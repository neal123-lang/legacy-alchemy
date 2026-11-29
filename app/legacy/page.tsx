import copy from '@/lib/copy.json';import {RoomPage} from '@/components/RoomPage';
const c=copy as Record<string,string[]>;
export default function Page(){return <RoomPage title={c.legacy[0]} lines={c.legacy.slice(1)} image="/images/pilgrimage.png" links={[{label:'Begin the Pilgrimage',href:'/begin-here'},{label:'Life from Home',href:'/life-from-home'}]}/>}
