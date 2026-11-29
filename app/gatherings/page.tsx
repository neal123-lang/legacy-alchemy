import lines from '@/lib/gatherings.json';import {RoomPage} from '@/components/RoomPage';
export default function Page(){return <RoomPage title="House Gatherings" lines={(lines as string[]).slice(1)}/>}
