// ? Variabel array kosong & link API
let memes = [];
const url = "https://api.imgflip.com/get_memes";

// ? Get memes function
const getMemes = async(memesData) => {
    try {
        const result = await fetch(memesData)
        const { data } = await result.json()
        memes = data.memes
        
        // * Show data function
        showData(memes)
    } catch(error) {
        console.log(error)
    }
}

// ? Show data function
const showData = (data) => {
    section.innerHTML = "";
    data.forEach(dataMeme => {
        const { name, url } = dataMeme
        const memeCard = document.createElement("div")
        memeCard.classList.add("meme-card")

        memeCard.innerHTML = `
            <div class="image-item">
                <img src="${url}" alt="Meme image" />
            </div>
            <h3>${name}</h3>
        `
        section.appendChild(memeCard)

        // Popup image
        const imageElement = memeCard.querySelectorAll(".image-item img")
        const nameElement = memeCard.querySelector("h3")

        popupContent(imageElement, nameElement)
    })
}

// ? Search function
const searchFunction = () => {
    let debounceTimer; 
    
    formSearch.addEventListener("submit", (event) => { 
        event.preventDefault(); 
        clearTimeout(debounceTimer); 

        debounceTimer = setTimeout(() => { 
            const inputValue = inputSearch.value.toLowerCase(); 
            const filteredData = memes.filter(e => e.name.toLowerCase().includes(inputValue)); 

            if (filteredData.length === 0) { 
                showData(memes); // Menampilkan semua data jika tidak ada hasil pencarian return; 
            } 

            showData(filteredData); 
            formSearch.reset(); 
        }, 300); // Debounce timer
    });
}

// ? Lazy loading function
const lazyLoading = () => {
    const imagesAll = document.querySelectorAll("img");
    const option = {
        root: null,
        marginRoot: "0px",
        threshold: 0.1
    }

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if(entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.target;
                observer.unobserve(img)
            }
        })
    }, option)
    
    imagesAll.forEach(image => {
        observer.observe(image)
    })
}

// ? Popup content
const popupContent = (dataImage, dataName) => {
    const overlay = document.querySelector(".overlay")
    const popupContent = document.querySelector(".popup-content")
    const closeToggle = document.querySelector(".close")
    const imagePopup = document.querySelector(".popup-content .content img")
    const titlePopup = document.querySelector(".popup-content .content .description h3")

    // Show
    dataImage.forEach(Image => {
        Image.onclick = () => {
            overlay.classList.add("open")
            popupContent.classList.add("open")
            imagePopup.src = Image.getAttribute("src")
            imagePopup.alt = "Meme image"
            titlePopup.innerHTML = `${dataName.textContent}`            
        }
    })
    
    // Close
    let delayTime;

    closeToggle.onclick = () => {
        overlay.classList.remove("open")
        popupContent.classList.remove("open")
        imagePopup.alt = ""
        delayTime = setTimeout(() => {
            imagePopup.src = "";
            titlePopup.innerHTML = ""
        }, 700)

    }
}

// ! Execution function
getMemes(url)
// lazyLoading()
searchFunction()