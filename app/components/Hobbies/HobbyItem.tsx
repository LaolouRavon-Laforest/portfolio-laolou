import Image from "next/image";
import { HobbiesItem } from "@/types/hobbies";

const HobbyItem = ({ hobby }: { hobby: HobbiesItem }) => (
    <div className="hobby-item">
        <div className="hobby-image">
            <Image
                src={hobby.image}
                alt={hobby.name}
                width={96}
                height={96}
            />
        </div>
        <p className="hobby-name">{hobby.name}</p>
    </div>
);

export default HobbyItem;