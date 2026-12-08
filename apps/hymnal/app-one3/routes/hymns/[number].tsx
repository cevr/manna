import { useParams } from 'one';

import { hymnAt, hymns } from '~/hymns/hymns';

import { HymnScreen } from '../../reader/HymnScreen';

export function generateStaticParams() {
  return hymns.map((hymn) => ({ number: String(hymn.number) }));
}

export default function Hymn() {
  const { number } = useParams<{ number: string }>();
  return <HymnScreen number={String(number)} hymn={hymnAt(String(number))} />;
}
