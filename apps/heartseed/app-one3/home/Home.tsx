import { useUserScheme } from 'one';

import { AddSheet } from '../add/AddSheet';
import { atoms } from '../live/app';
import { Settings } from '../settings/Settings';
import { HomeOver, type HomeProps } from './HomeOver';

/** Home over the app's own atoms, in the scheme its window is drawn in, with its two sheets. */
export function Home(props: HomeProps) {
  const { value } = useUserScheme();
  return (
    <HomeOver
      {...props}
      atoms={atoms}
      scheme={value}
      sheets={{
        add: <AddSheet onDone={props.onAddDone} onAny={props.onAny} />,
        settings: (onDone) => (
          <Settings
            onDone={onDone}
            onAbout={props.onAbout}
            onWelcome={() => {
              onDone();
              props.onHow();
            }}
          />
        ),
      }}
    />
  );
}
