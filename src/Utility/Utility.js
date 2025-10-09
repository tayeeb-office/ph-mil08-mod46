

export const HandelInstallation = (AppID) => {

        const storedData = JSON.parse(localStorage.getItem("installList")) || [];

        if (storedData.includes(AppID)) {
            alert("This app is already installed!");
            console.log("Duplicate install attempt:", AppID);
            return;
        }

        else{
            

        storedData.push(AppID);

  
        localStorage.setItem("installList", JSON.stringify(storedData));
        }
}