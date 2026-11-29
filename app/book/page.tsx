import copy from '@/lib/copy.json';import {RoomPage} from '@/components/RoomPage';
const c=copy as Record<string,string[]>;
export default function Page(){return <RoomPage title={c['book'][0]} lines={c['book'].slice(1)} image={'/images/book.png'} links={[]}/>}
