import { useState } from "react";
import Interests from "./Interests";
import Profile from "./Profile";
import Settings from "./Settings";


const TabForm = () => {

    const [activeTab, setActiveTab] = useState(0)
    const tabs = [
        {
            name: 'Profile',
            component: Profile
        },
        {
            name : 'Interests',
            component: Interests
        },
        {
            name: 'Settings',
            component: Settings
        }
    ]
    const ActiveTabComponent = tabs[activeTab].component
    return (
        <div>
           <div className="header-container">
             {
                tabs.map((t,index) => (
                    <div
                     key={index} 
                     onClick={() => {setActiveTab(index)}}
                     className="header">
                        {t.name}
                    </div>
                ))
             }
           </div>
           <div>
             <ActiveTabComponent />
           </div>
        </div>
    );
};

export default TabForm;