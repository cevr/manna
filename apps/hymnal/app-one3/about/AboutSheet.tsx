/**
 * The sheet `About this hymn` a hymn's page opens from its head line, as
 * v2's (`src/reader/About.tsx`): `Done` (a button so labelled, its hit
 * area 12 points past it) closes it; under it the hymn's `<n> <title>`;
 * then `More like this`, the hymns whose meaning lies nearest
 * (`moreLike`); `Topics`, the Topical index's topics it is listed under;
 * `Scripture`, the passages the Scriptural index gives it; and `Sing to
 * another tune`, the other hymns of its metre (none for an irregular
 * metre). Each group's heading is level 2, named by the group's name; a
 * group the indexes give nothing for is left out.
 *
 * A hymn row is a link named `<n>, <title>`: the sheet closes and that
 * hymn's page is pushed where it was. A topic or a passage is a link named
 * by its words: the sheet and the pages under it close onto home, a topic
 * opening the home list's `Topics` tab at it (`openAtTopic`), a passage
 * searching the hymns for where it begins (`passageQuery`, the search in
 * `about` mode, its keyboard kept down). Home replaces the stack's first
 * screen when that is not home (`homeSteps`). A card a link opens while
 * the sheet is up takes its place (`useGivesWay`).
 */

import { useAtomSet } from '@effect/atom-react';
import { Option } from 'effect';
import type { ReactNode } from 'react';
import { useNavigation, useParams, useRouter } from 'one';
import { Scroll } from 'one/ui';

import { hymnAt, type HymnText } from '~/hymns/hymns';
import { passageQuery, passageText, referencesOf, sameMetre, topicsOf } from '~/hymns/indexes';
import { moreLike } from '~/hymns/meaning';
import { ABOUT_GROUPS, MORE_LIKE } from '~/reader/about-rules';
import { openAtTopic, searchAt, searchOpen, searchQuery } from '~/reader/place';

import { useGivesWay } from '../player/givesWay';
import { useDone } from '../ui/done';
import { hymnHref } from '../ui/href';
import { PressArea } from '../ui/Press';
import { onWeb } from '../ui/platform';
import { homeSteps, hymnGoes } from './steps';
import './about.css';

export function AboutScreen() {
  useGivesWay();
  const params = useParams<{ readonly hymn?: string }>();
  return <AboutSheet hymn={hymnAt(String(params.hymn ?? ''))} />;
}

function AboutSheet({ hymn }: { readonly hymn: Option.Option<HymnText> }) {
  const router = useRouter();
  const done = useDone();
  const navigation = useNavigation();
  const setQuery = useAtomSet(searchQuery);
  const setSearching = useAtomSet(searchOpen);
  const setTopic = useAtomSet(openAtTopic);
  const openHymn = (number: number) => {
    if (onWeb || hymnGoes(navigation.getState()) === 'replace') {
      void router.replace(hymnHref(number));
      return;
    }
    router.back();
    void router.push(hymnHref(number));
  };
  const home = () => {
    const { dismiss, replace } = homeSteps(navigation.getState());
    if (dismiss) router.dismissAll();
    if (replace) void router.replace('/');
  };
  const search = (query: string) => {
    setQuery(query);
    setSearching(searchAt('/', 'about'));
    home();
  };
  const openTopic = (name: string) => {
    setTopic(Option.some(name));
    setSearching(Option.none());
    home();
  };
  return (
    <div data-testid="about-sheet" className="about-sheet">
      <div className="about-head">
        <button type="button" aria-label="Done" className="about-done" onClick={done}>
          Done
        </button>
      </div>
      {Option.match(hymn, {
        onNone: () => <p className="about-note">No hymn</p>,
        onSome: (shown) => (
          <Scroll style={{ flex: 1, minHeight: 0 }}>
            <div className="about-body">
              <p className="about-name">{`${shown.number} ${shown.title}`}</p>
              <Group name={ABOUT_GROUPS.like}>
                {hymnRows(moreLike(shown.number, MORE_LIKE), 'about-like', openHymn)}
              </Group>
              <Group name={ABOUT_GROUPS.topics}>
                {topicsOf(shown.number).map((topic, i) => (
                  <SearchRow
                    key={`${i}`}
                    testID={`about-topic-${i}`}
                    label={topic.name}
                    detail={topic.parent}
                    onPress={() => openTopic(topic.name)}
                  />
                ))}
              </Group>
              <Group name={ABOUT_GROUPS.scripture}>
                {referencesOf(shown.number).map((passage, i) => (
                  <SearchRow
                    key={`${i}`}
                    testID={`about-scripture-${i}`}
                    label={passageText(passage)}
                    detail={Option.none()}
                    onPress={() => search(passageQuery(passage))}
                  />
                ))}
              </Group>
              <Group name={ABOUT_GROUPS.tune}>
                {hymnRows(sameMetre(shown.number), 'about-tune', openHymn)}
              </Group>
            </div>
          </Scroll>
        ),
      })}
    </div>
  );
}

function Group({ name, children }: { readonly name: string; readonly children: Array<ReactNode> }) {
  if (children.length === 0) return <></>;
  return (
    <>
      <h2 aria-label={name} className="about-heading">
        {name}
      </h2>
      <div className="about-group">{children}</div>
    </>
  );
}

const hymnRows = (numbers: ReadonlyArray<number>, prefix: string, open: (number: number) => void) =>
  numbers.flatMap((number) =>
    Option.toArray(hymnAt(String(number))).map((hymn) => (
      <button
        key={hymn.number}
        type="button"
        role="link"
        data-testid={`${prefix}-${hymn.number}`}
        aria-label={`${hymn.number}, ${hymn.title}`}
        className="about-row"
        onClick={() => open(hymn.number)}
      >
        <span className="about-number">{hymn.number}</span>
        <span className="about-title">{hymn.title}</span>
        <PressArea />
      </button>
    )),
  );

function SearchRow({
  testID,
  label,
  detail,
  onPress,
}: {
  readonly testID: string;
  readonly label: string;
  readonly detail: Option.Option<string>;
  readonly onPress: () => void;
}) {
  return (
    <button
      type="button"
      role="link"
      data-testid={testID}
      aria-label={label}
      className="about-row"
      onClick={onPress}
    >
      <span className="about-title">{label}</span>
      {Option.match(detail, {
        onNone: () => <></>,
        onSome: (text) => <span className="about-detail">{text}</span>,
      })}
      <PressArea />
    </button>
  );
}
