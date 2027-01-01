import { dev } from 'virtual:heartseed-build';

import { HomeProbe } from '../../home/HomeProbe';
import { probing } from '../../state/probe';

export default probing(dev, HomeProbe, () => <></>);
