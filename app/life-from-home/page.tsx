import copy from '@/lib/copy.json';import {RoomPage} from '@/components/RoomPage';
const c=copy as Record<string,string[]>;
export default function Page(){return <RoomPage title={c['life'][0]} lines={c['life'].slice(1)} image={''} links={[]}/>}
