import copy from '@/lib/copy.json';import {RoomPage} from '@/components/RoomPage';import {BeginForm} from '@/components/BeginForm';
const c=copy as Record<string,string[]>;
export default function Page(){return <><RoomPage title={c.begin[0]} lines={c.begin.slice(1).filter(x=>!x.startsWith('['))}/><BeginForm/></>}
