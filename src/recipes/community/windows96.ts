export const match = "windows96.net" // RegExp or urlish matching
export const activator = () => {
    fetch("https://windows96.net/rofs.json");
}