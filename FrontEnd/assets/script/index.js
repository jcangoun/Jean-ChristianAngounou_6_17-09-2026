
document.addEventListener("DOMContentLoaded", function () {
    console.log("Mince, c est bon?");
    try {
    const fetch = fetch('http://localhost:5678/api/works');
    const fetchPures = fetch.json
    console.log(fetchPures)

    }
    catch {
        
    }
    
    // On recupere les produits dans l Api avec ("http://localhost:5678.works")
// async function fetchLesProduits() { 

//     try {
//         const response = await fetch("http://localhost:5678.works");
//         const data = await response.json();
//         console.log(data);
//     } catch (error) {
//         console.log( error)
//     }

// }

// fetchLesProduits();
});