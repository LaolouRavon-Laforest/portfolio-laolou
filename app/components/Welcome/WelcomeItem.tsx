import { WelcomeItem } from "@/types/welcome";

const WelcomeIcon = ({ welcome }: { welcome: WelcomeItem }) => (
    <div className="welcome">
        <h1>{welcome.name}</h1>
        <hr />
        <h2>{welcome.title}</h2>
        <img src={welcome.photo} alt={welcome.name} />
    </div>
);
export default WelcomeIcon;