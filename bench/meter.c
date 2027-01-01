// Runs a command once and prints one JSON line: what the kernel counted for
// that process alone, read from its zombie before it is reaped, as
// /usr/bin/time -l does. macOS only.
//   meter INPUT COMMAND [ARG...]     its standard input is the file INPUT
// The command's standard output comes here and is counted, not shown.
#include <fcntl.h>
#include <libproc.h>
#include <mach/mach_time.h>
#include <signal.h>
#include <spawn.h>
#include <stdio.h>
#include <sys/resource.h>
#include <sys/wait.h>
#include <time.h>
#include <unistd.h>

extern char **environ;
static volatile pid_t child;

// A silent program must not hold the bench for ever, nor outlive it.
static void give_up(int number) {
  if (child > 1) kill(child, SIGKILL);
  _exit(number == SIGALRM ? 3 : 1);
}

static uint64_t now(void) { return clock_gettime_nsec_np(CLOCK_MONOTONIC_RAW); }

int main(int argc, char **argv) {
  if (argc < 3) return 2;
  signal(SIGALRM, give_up);
  signal(SIGTERM, give_up);
  signal(SIGINT, give_up);
  mach_timebase_info_data_t base;
  mach_timebase_info(&base);
  int out[2];
  if (pipe(out) != 0) return 1;
  posix_spawn_file_actions_t files;
  posix_spawn_file_actions_init(&files);
  posix_spawn_file_actions_addopen(&files, 0, argv[1], O_RDONLY, 0);
  posix_spawn_file_actions_adddup2(&files, out[1], 1);
  posix_spawn_file_actions_addclose(&files, out[0]);
  posix_spawn_file_actions_addclose(&files, out[1]);
  pid_t pid;
  uint64_t start = now();
  if (posix_spawn(&pid, argv[2], &files, NULL, argv + 2, environ) != 0) return 1;
  child = pid;
  alarm(120);
  close(out[1]);
  static char text[1 << 16];
  uint64_t first = 0, printed = 0;
  ssize_t got;
  while ((got = read(out[0], text, sizeof text)) > 0) {
    if (first == 0) first = now();
    printed += got;
  }
  siginfo_t info;
  if (waitid(P_PID, (id_t)pid, &info, WEXITED | WNOWAIT) != 0) return 1;
  uint64_t end = now();
  struct rusage_info_v4 seen;
  if (proc_pid_rusage(pid, RUSAGE_INFO_V4, (rusage_info_t *)&seen) != 0) return 1;
  struct rusage used;
  int status;
  child = 0;
  if (wait4(pid, &status, 0, &used) != pid || !WIFEXITED(status)) return 1;
  printf("{\"exit\":%d,\"printed\":%llu,\"instructions\":%llu,\"peak\":%llu,\"rss\":%ld,"
         "\"cpu_us\":%llu,\"start_us\":%llu,\"wall_us\":%llu}\n",
         WEXITSTATUS(status), printed, seen.ri_instructions, seen.ri_lifetime_max_phys_footprint,
         used.ru_maxrss,
         (seen.ri_user_time + seen.ri_system_time) * base.numer / base.denom / 1000,
         ((first == 0 ? end : first) - start) / 1000, (end - start) / 1000);
  return 0;
}
