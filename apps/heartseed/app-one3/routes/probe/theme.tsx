import { dev } from 'virtual:heartseed-build';

import { probing } from '../../state/probe';
import { ThemeProbe } from '../../ui/ThemeProbe';

export default probing(dev, ThemeProbe, () => <></>);
