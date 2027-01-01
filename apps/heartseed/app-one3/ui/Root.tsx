/**
 * The root: the pending frame until the reader's appearance and the garden's
 * read are in, then the first minute when the store holds no recital it can
 * read, home when it holds one, and Today when the plants could not be read,
 * decided once per launch (`src/first/flow.ts`). Which screen shows after
 * that is this state alone, with no address and nothing stored, so nothing
 * restores the last screen. Whenever Say it listens the screen is Today; the
 * first minute and a launch still undecided stay as they are.
 */

import { useAtomValue } from '@effect/atom-react';
import { Option } from 'effect';
import * as AsyncResult from 'effect/reactivity/AsyncResult';
import { type ReactNode, useRef, useState } from 'react';

import { type Opening, openingOf, shownOpening } from '~/first/flow';
import { type Tour, tourStep, type TourTap } from '~/first/tour';
import { screenOf } from '~/sayit/screen';

import { About } from '../about/About';
import { Licences } from '../about/Licences';
import { Chooser } from '../chooser/Chooser';
import { FirstMinute } from '../first/FirstMinute';
import { Grows } from '../first/Grows';
import { Welcome } from '../first/Welcome';
import { HeldIcons } from '../home/HeldIcons';
import { Home } from '../home/Home';
import { List } from '../list/List';
import { atoms } from '../live/app';
import { Today } from '../today/Today';
import { Pending } from './Pending';

/** The screens once the launch has opened: `add` is home with the Add sheet over it. */
type Screen = 'today' | 'home' | 'add' | 'choose' | 'about' | 'licences' | 'list';

/** The screen an opened launch begins on. */
const screenAt = (opening: Opening): Screen => {
  if (opening === 'home') return 'home';
  return 'today';
};

/** The screens, with home's pictures held beside whichever shows. */
export function Root() {
  const [pictured, setPictured] = useState(false);
  return (
    <>
      <Screens pictured={pictured} />
      <HeldIcons onHeld={() => setPictured(true)} />
    </>
  );
}

function Screens({ pictured }: { readonly pictured: boolean }) {
  const listening = screenOf(AsyncResult.value(useAtomValue(atoms.sayItView))).listening;
  const appearance = AsyncResult.value(useAtomValue(atoms.appearanceView));
  const garden = openingOf(AsyncResult.value(useAtomValue(atoms.gardenView)));
  const read = Option.match(appearance, { onNone: (): Opening => 'pending', onSome: () => garden });
  const [decided, setDecided] = useState<Opening>('pending');
  const [screen, setScreen] = useState<Screen>('home');
  const [list, setList] = useState('');
  const [tour, setTour] = useState<Tour>('off');
  const homeAt = useRef(0);
  const tapTour = (tap: TourTap) => setTour((now) => tourStep(now, tap));
  if (decided === 'pending' && read !== 'pending') {
    setDecided(read);
    setScreen(screenAt(read));
  }
  if (screen !== 'today' && listening) {
    setScreen('today');
    tapTour('Leave');
  }
  /** Shows `next`; any screen but home ends the tour. */
  const show = (next: Screen) => {
    setScreen(next);
    if (next !== 'home' && next !== 'add') tapTour('Leave');
  };
  const toHome = () => show('home');
  const toToday = () => show('today');
  const opening = shownOpening(decided, read);
  if (opening === 'pending') return <Pending />;
  if (opening === 'first')
    return (
      <FirstMinute
        onContinue={() => {
          setDecided('home');
          show('home');
          tapTour('Continue');
        }}
      />
    );
  if (screen === 'home' && tour === 'welcome')
    return <Welcome onBegin={() => tapTour('Begin')} onSkip={() => tapTour('Skip')} />;
  if (screen === 'home' && tour === 'grows') return <Grows onOn={() => tapTour('See')} />;
  const home = (
    <Home
      adding={screen === 'add'}
      pictured={pictured}
      tips={tour === 'tips'}
      scrolled={homeAt.current}
      onScrolled={(offset) => {
        homeAt.current = offset;
      }}
      onToday={toToday}
      onAdd={() => show('add')}
      onAddDone={toHome}
      onAny={() => show('choose')}
      onAbout={() => show('about')}
      onHow={() => tapTour('How')}
      onGotIt={() => tapTour('GotIt')}
      onOpen={(id) => {
        setList(id);
        show('list');
      }}
    />
  );
  const pages: Readonly<Record<Screen, () => ReactNode>> = {
    home: () => home,
    add: () => home,
    today: () => <Today onField={toHome} />,
    list: () => <List id={list} home={home} onField={toHome} onToday={toToday} />,
    about: () => <About onField={toHome} onLicences={() => show('licences')} />,
    licences: () => <Licences onAbout={() => show('about')} />,
    choose: () => <Chooser onBack={() => show('add')} onAdded={toHome} />,
  };
  return pages[screen]();
}
