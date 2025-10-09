import { ToastContainer,toast } from 'react-toastify';


export const HandelInstallation = (AppID) => {

        const storedData = JSON.parse(localStorage.getItem("installList")) || [];

        if (storedData.includes(AppID)) {
            toast("This app is already installed!");
            return;
        }

        else{
            

        storedData.push(AppID);
        toast("App Installed!");

  
        localStorage.setItem("installList", JSON.stringify(storedData));
        }
}