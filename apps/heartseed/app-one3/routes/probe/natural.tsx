import { dev } from 'virtual:heartseed-build';

import { NaturalProbe } from '../../natural/NaturalProbe';
import { probing } from '../../state/probe';

export default probing(dev, NaturalProbe, () => <></>);
