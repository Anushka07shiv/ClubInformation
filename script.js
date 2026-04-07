const clubs = [
    { 
        name: "Alaap Club", 
        place: "Top Floor, A Block", 
        img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1000&auto=format&fit=crop",
        about: "The Alaap Club is the heart of musical expression..."
    },
    { 
       name: "Chitran Club", 
        place: "4th Floor, B Block", 
        img: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=1000&auto=format&fit=crop",
        about: "Dedicated to fine arts, painting, and sketching..."
    },
    { 
        name: "Rangmanch Club", 
        place: "2nd Floor, D Block", 
        img: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=800&q=80",
        about: "The drama and theater society. We specialize in street plays, stage dramas, and mime." 
    },
    { 
         name: "Samvaad Club", 
        place: "CRC Building", 
        img: "https://images.unsplash.com/photo-1523908511403-7fc7b25592f4?q=80&w=1000&auto=format&fit=crop",
        about: "The debate and literary society..."  
    },
    { 
        name: "Kalakriti Club", 
        place: "2nd Floor, D Block", 
        img: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80",
        about: "A hub for creative crafts and sculpture, turning imagination into tangible art." 
    },
    { 
        name: "Social & Green Club", 
        place: "2nd Floor, D Block", 
        img: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80",
        about: "Focusing on sustainability, environmental awareness, and community service." 
    },
    { 
        name: "Natraj Club", 
        place: "Top Floor, A Block", 
        img: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=800&q=80",
        about: "The dance club celebrating both classical and contemporary dance forms." 
    },
    { 
        name: "Yodha Club", 
        place: "GI Ground", 
        img: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80",
        about: "Our sports committee dedicated to outdoor games, athletics, and physical fitness." 
    },
    { 
        name: "Jigyasaa Club", 
        place: "A-block (LRA 101)", 
        img: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80",
        about: "The quiz and knowledge club for curious minds seeking to explore the unknown." 
    }
];

const homeView = document.getElementById('home-view');
const aboutView = document.getElementById('about-view');
const aboutContent = document.getElementById('about-content');

function init() {
    clubs.forEach((club, index) => {
        const card = document.createElement('div');
        card.className = 'club-card';
        card.innerHTML = `
            <img src="${club.img}" alt="${club.name}" class="card-img">
            <div class="card-info">
                <h3>${club.name}</h3>
                <p>📍 ${club.place}</p>
            </div>
        `;
        card.onclick = () => showAbout(index);
        homeView.appendChild(card);
    });
}

function showAbout(index) {
    const club = clubs[index];
    homeView.classList.add('hidden');
    aboutView.classList.remove('hidden');
    window.scrollTo(0,0);
    
    aboutContent.innerHTML = `
        <img src="${club.img}" alt="${club.name}" class="about-banner">
        <div class="about-text-container">
            <h1 style="color: #010008; margin-top:0;">${club.name}</h1>
            <p><strong>Assigned Place:</strong> ${club.place}</p>
            <hr style="border: 0.5px solid #333; margin: 20px 0;">
            <p style="line-height: 1.8; font-size: 1.1rem; color: #ccc;">${club.about}</p>
        </div>
    `;
}

function showHome() {
    aboutView.classList.add('hidden');
    homeView.classList.remove('hidden');
}

init();