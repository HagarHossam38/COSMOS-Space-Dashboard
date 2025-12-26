// WRITE YOUR JS CODE HERE
const sidebar = document.getElementById('sidebar');
const sidebarToggle = document.getElementById('sidebar-toggle');
const header = document.getElementById('header');
//Nav links
const navLinks = document.querySelectorAll('.nav-link');

const appSections = document.querySelectorAll('.app-section');

let currentSection;
//=====================================================================
//**** 1.TodaySpac Section****
let todaySpaceData; //fetch data
const dateInput = document.getElementById('apod-date-input');
const diplayedImg = document.getElementById('apod-image');
const todayApodBtn = document.getElementById('today-apod-btn');
const loadDateApodBtn = document.getElementById('load-date-btn');
const apodDateInput = document.getElementById('apod-date-input');
const apodDateText = document.getElementById('apod-formatted-date');
const apodDateParagraph = document.getElementById('apod-date');
//info to show
const apodTitle = document.getElementById('apod-title');
const apodDateDetails = document.getElementById('apod-date-detail');
const apodExplanation = document.getElementById('apod-explanation');
const apodCopyright = document.getElementById('apod-copyright');
//img details
const apodDateInfo = document.getElementById('apod-date-info');
const apodMediaType = document.getElementById('apod-media-type');
//===================================
//loading screen
let getTodaysFlag = false;
const apodLoading = document.getElementById('apod-loading');
const apodLoadingIcon = document.getElementById('loading-icon');
const apodLoadingFailedIcon = document.getElementById('loading-failed-icon');
const apodLoadingText = apodLoading.querySelector('p');
///View Full Resolution
const viewFullResolution = document.getElementById('viewResolutionBtn');
const viewFullResolutionParent = viewFullResolution.parentElement.parentElement;

//=====
//**** 2.Launches Section****
let launchesArrayData;
//main launch data
let mainLaunchName = document.getElementById('main-launch-name');
let mainLaunchServiceProvider = document.getElementById('main-launch_service_provider');
let mainLaunchRocketConfigName = document.getElementById('main-launch_rocketConfig-name');
let daysUntilLaunchSection = document.getElementById('daysUntilLaunch-Section');
let daysUntilLaunchText = document.getElementById('daysUntilLaunchText');
let mainLaunchDate = document.getElementById('main-launch-Date');
let mainLaunchTime = document.getElementById('main-launch-Time');
let mainLaunchLocation = document.getElementById('main-launch-location');
let mainLaunchCountry = document.getElementById('main-launch-country');
let mainLaunchDescription = document.getElementById('main-launch-description');
let mainLaunchImage = document.getElementById('main-launch-image');
let mainLaunchStatus = document.getElementById('main-launch-status');
//launches-grid
let launchesGrid = document.getElementById('launches-grid');

//=====
//**** 3.Planets Section****
let PlanetsData;
//Main Planet
let planetMainImage = document.getElementById('planet-detail-image');
let planetMainName = document.getElementById('planet-detail-name');
let planetMainDescription = document.getElementById('planet-detail-description');
let planetMainRadius = document.getElementById('planet-radius');
let planetMainDistance = document.getElementById('planet-distance');
let planetMainMass = document.getElementById('planet-mass');
let planetMainDensity = document.getElementById('planet-density');
let planetMainOrbitalPeriod = document.getElementById('planet-orbital-period');
let planetMainRotation = document.getElementById('planet-rotation');
let planetMainMoons = document.getElementById('planet-moons');
let planetMainGravity = document.getElementById('planet-gravity');
//Main Planet - Discovery Info
let planetMainDiscoverer = document.getElementById('planet-discoverer');
let planetMainDiscoveryDate = document.getElementById('planet-discovery-date');
let planetMainBodyType = document.getElementById('planet-body-type');
let planetMainVolume = document.getElementById('planet-volume');
//Main Planet - Quick Facts
let planetMainFactsSection = document.getElementById('planet-facts');
//Main Planet -  Orbital Characteristics
let planetMainPerihelion = document.getElementById('planet-perihelion');
let planetMainAphelion = document.getElementById('planet-aphelion');
let planetMainEccentricity = document.getElementById('planet-eccentricity');
let planetMainInclination = document.getElementById('planet-inclination');
let planetMainAxialTilt = document.getElementById('planet-axial-tilt');
let planetMainTemp = document.getElementById('planet-temp');
let planetMainEscape = document.getElementById('planet-escape');
//Clickable Planets
let clickablePlanets;
let planetGrid = document.getElementById('planets-grid');

//Planet Comparison
let planetComparisonTbody = document.getElementById('planet-comparison-tbody');
const planetColors = {
    Mercury: "#eab308",
    Venus: "#f97316",
    Earth: "#3b82f6",
    Mars: "#ef4444",
    Jupiter: "#fb923c",
    Saturn: "#facc15",
    Uranus: "#06b6d4",
    Neptune: "#2563eb"
};

const planetTypeStyles = {
    "Terrestrial": { bg: "#f9731680", color: "#fb923c" },
    "Gas Giant": { bg: "#a855f780", color: "#c084fc" },
    "Ice Giant": { bg: "#3b82f680", color: "#60a5fa" }
};

//=====================================================================
//Call fetch functions
getLaunches();
showApodYesterday();
getPlanets();
//=====================================================================
//=====================================================================
//=====================================================================
////////////////////////////////////////////////////////////////////////

//====================Events====================
//=====
//Show/Hide Section through nav links
for (let i = 0; i < navLinks.length; i++) {
    navLinks[i].addEventListener('click', function (e) {
        // Reset all nav links to default (inactive) style
        navLinks.forEach(navLink => {
            navLink.classList.add('text-slate-300', 'hover:bg-slate-800');
            navLink.classList.remove('text-blue-400', 'bg-blue-500/10');
        })
        // Get the clicked nav link
        currentSection = e.currentTarget;
        // Apply active styles to the clicked links
        currentSection.classList.remove('text-slate-300', 'hover:bg-slate-800');
        currentSection.classList.add('text-blue-400', 'bg-blue-500/10');
        // Get the clicked nav link
        let sectionID = currentSection.getAttribute('data-section');
        // Show the matching section and hide the others
        for (let j = 0; j < appSections.length; j++) {
            if (appSections[j].getAttribute('data-section') == sectionID) {
                appSections[j].classList.remove('hidden');
            }
            else {
                appSections[j].classList.add('hidden');
            }
        }
        // Close the sidebar after selecting a section
        sidebar.classList.remove('sidebar-open');
    })
}
//=====

//**** **Sidebar** ***
sidebarToggle.addEventListener('click', function (e) {
    e.stopPropagation();  // Prevent the click event from reaching the body
    sidebar.classList.add('sidebar-open');
});
sidebar.addEventListener('click', function (e) {
    e.stopPropagation();// Prevent clicks inside the sidebar from closing it
});
document.body.addEventListener('click', function (e) {
    sidebar.classList.remove('sidebar-open');
});

//=====
//**** 1.TodaySpac Section****
todayApodBtn.addEventListener('click', (e) => {
    showApodYesterday();
})
loadDateApodBtn.addEventListener('click', (e) => {
    let selectedDate = apodDateInput.value;
    getTodaySpace(selectedDate);
})
//change data span immediatly (date input)
dateInput.addEventListener('input', function () {

    // Get the value from the input and convert it to a Date object
    let selectedDate = new Date(apodDateInput.value);

    // Display it in Month Day, Year format
    apodDateText.textContent = selectedDate.toLocaleDateString('en-US', {
        month: 'short', // Jan, Feb, Mar...
        day: 'numeric', // 1, 2, 3...
        year: 'numeric' // 2025
    });
})

//=====
//**** 2.Launches Section****


//=====================================================================
//**** 3.Planets Section****


//=====================================================================
//=====================================================================
///////////////////////////////////////////////////////////////////////////////

//====================functions====================
//=====
//**** 1.TodaySpac Section****
//`${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(new Date().getDate()).padStart(2, '0')
//=> 3shan ngeb tare5 el nahrda fy el format da 3la 7asb taw2et masr ===> chatGPT

async function getTodaySpace(date = `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(new Date().getDate()).padStart(2, '0')}`) {
    try {
        let response = await fetch(`https://api.nasa.gov/planetary/apod?api_key=hFUA8gWHc3fRuZnLQdkSdZsfK9ftJ2FNNwOLLuZi&date=${date}`);
        if (!response.ok) {
            throw new Error('Failed to fetch APOD');
        }
        else {
            todaySpaceData = await response.json();
            fillTodaySpaceData(date);
            // return true;
        }
    }
    catch (error) {
        showLoadingError();
        // return false;
    }
}

async function showApodYesterday() {
    showLoading();
    // //ygrb ygen el nahrda
    // let success = await getTodaySpace();
    // if (!success) {
    //     //  console.log('yesterday');
    //     //lw 7sl error ygeb embar7
    //     let yesterday = new Date();
    //     yesterday.setDate(yesterday.getDate() - 1);
    //     await getTodaySpace(
    //         `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`
    //     );
    // }

    try {
        let response = await fetch(`https://api.nasa.gov/planetary/apod?api_key=hFUA8gWHc3fRuZnLQdkSdZsfK9ftJ2FNNwOLLuZi`);
        if (!response.ok) {
            throw new Error('Failed to fetch APOD');
        }
        else {
            todaySpaceData = await response.json();
            fillTodaySpaceData(date);
        }
    }
    catch (error) {
        let yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        await getTodaySpace(
            `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`
        );

    }
    //Set Data Input
    let todaysDate = new Date();
    apodDateText.textContent = todaysDate.toLocaleDateString('en-US', {
        month: 'short',   // اختصار اسم الشهر: Jan, Feb, Mar...
        day: 'numeric',   //Day number
        year: 'numeric'   // Whole year
    });


    apodDateInput.value = todaysDate.getFullYear() + '-' +
        String(todaysDate.getMonth() + 1).padStart(2, '0') + '-' +
        String(todaysDate.getDate()).padStart(2, '0');
    // console.log(apodDateInput.value);
    // console.log(todaysDate);

}

function showLoading() {
    //Show loading screen & hide img
    viewFullResolutionParent.classList.add('hidden');
    diplayedImg.classList.add('hidden');
    apodLoading.classList.remove('hidden');
    //add loader content
    apodLoadingFailedIcon.classList.add('hidden');
    apodLoadingIcon.classList.remove('hidden');
    apodLoadingText.textContent = "Loading today's image...";

    //// Change Content
    apodDateParagraph.textContent = `Astronomy Picture of the Day - Loading...`
    apodTitle.textContent = `Loading...`;
    apodDateDetails.lastChild.textContent = `Loading...`;
    apodExplanation.textContent = 'Loading description...';
    apodCopyright.innerHTML = ``;
    apodDateInfo.textContent = `Loading...`;
    apodMediaType.textContent = 'image';
}
function showLoadingError() {
    viewFullResolutionParent.classList.add('hidden');
    diplayedImg.classList.add('hidden');
    apodLoading.classList.remove('hidden');

    apodLoadingIcon.classList.add('hidden');
    apodLoadingFailedIcon.classList.remove('hidden');
    apodLoadingText.textContent = 'Failed to load image';


    //// Change Content

    apodDateParagraph.textContent = `Astronomy Picture of the Day - Invalid Date`
    apodDateDetails.lastChild.textContent = `Invalid Date`;
    apodTitle.textContent = ``;
    apodExplanation.textContent = '';
    apodCopyright.innerHTML = ``;
    apodDateInfo.textContent = `Invalid Date`;
    apodMediaType.textContent = 'Video';
}
function fillTodaySpaceData(date) {
    //Convet date from 12-25-2025 to December 25, 2025
    let selectedDate = new Date(date);
    let LongDate = selectedDate.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
    });
    //   console.log('data:  ', todaySpaceData);
    //Fill UI
    apodDateParagraph.textContent = `Astronomy Picture of the Day - ${LongDate}`
    diplayedImg.setAttribute('src', todaySpaceData.url);
    viewFullResolutionParent.classList.remove('hidden');
    viewFullResolution.href = todaySpaceData.url;
    apodTitle.textContent = todaySpaceData.title;
    apodDateDetails.lastChild.textContent = LongDate;
    apodExplanation.textContent = todaySpaceData.explanation;
    apodCopyright.innerHTML = `& copy; ${todaySpaceData.copyright} `;
    if (todaySpaceData.copyrigh == undefined) {
        apodCopyright.innerHTML = ``;
    }
    apodDateInfo.textContent = LongDate;
    apodMediaType.textContent = todaySpaceData.media_type;
    //Show image
    apodLoading.classList.add('hidden');
    diplayedImg.classList.remove('hidden');
}
//=====

//**** 2.Launches Section****

async function getLaunches() {
    try {
        let response = await fetch(`https://ll.thespacedevs.com/2.3.0/launches/upcoming/?limit=10`);
        let responseData = await response.json();
        // console.log(launchesArrayData);
        launchesArrayData = responseData.results;
        //console.log(launchesArrayData);
        let mainIndex = 0;
        // mainIndex = Math.floor(Math.random() * launchesArrayData.length);
        fillMainLaunch(mainIndex);
        fillLaunchGrid(mainIndex);
        if (!response.ok) {
            throw new Error('Failed to fetch Launches');
        }
    }
    catch (error) {
        console.log(error);
        console.log("Launches error");
    }
}

//Helper function => calculate  daysLeft , formattedDate &formattedTime
function HandleLaunchDate(index) {
    const launchDate = new Date(launchesArrayData[index].net);
    const today = new Date();

    let daysLeft = Math.ceil(
        (launchDate - today) / (1000 * 60 * 60 * 24)
    );
    let formattedDate = launchDate.toLocaleDateString('en-US', {
        weekday: 'long',    // Friday
        year: 'numeric',    // 2025
        month: 'long',      // December
        day: 'numeric'      // 26
    });
    let formattedTime = launchDate.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,       // 12-hour format
        timeZone: 'UTC'     // Convert to UTC
    });
    return [daysLeft, formattedDate, formattedTime]
}
function fillMainLaunch(index) {
    // console.log(launchesArrayData[index]);
    const [daysLeft, formattedDate, formattedTime] = HandleLaunchDate(index);


    daysUntilLaunchText.textContent = daysLeft;
    if (daysLeft < 1) {
        daysUntilLaunchSection.classList.add('hidden');
        daysUntilLaunchSection.classList.remove('inline-flex');
    }
    else {
        daysUntilLaunchSection.classList.remove('hidden');
        daysUntilLaunchSection.classList.add('inline-flex');
    }


    mainLaunchName.textContent = launchesArrayData[index].name;
    mainLaunchServiceProvider.textContent = launchesArrayData[index].launch_service_provider?.name ?? "Unknown";
    mainLaunchRocketConfigName.textContent = launchesArrayData[index].rocket?.configuration?.name ?? "N/A";
    mainLaunchDate.textContent = formattedDate;
    mainLaunchTime.textContent = formattedTime + " UTC";
    mainLaunchCountry.textContent = launchesArrayData[index].pad?.country?.name ?? "Unknown";
    mainLaunchLocation.textContent = launchesArrayData[index].pad?.location?.name ?? "Unknown";
    mainLaunchDescription.textContent = launchesArrayData[index].mission?.description ?? "Details TBD.";
    mainLaunchImage.innerHTML = `  ${launchesArrayData[index].image?.image_url ? `
                    <div class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50">
                        <img src="${launchesArrayData[index].image.image_url}" alt="${launchesArrayData[index].name}" class="w-full h-full object-cover" onerror="this.onerror=null; this.src='/images/launch-placeholder.png';" />
                        <div class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"></div>
                    </div>
                    ` : `
                    <div class="flex items-center justify-center h-full min-h-[400px] bg-slate-900/50 rounded-2xl">
                        <div class="text-center">
                            <i class="fas fa-rocket text-6xl text-slate-700 mb-4"></i>
                            <p class="text-slate-500">No image available</p>
                        </div>
                    </div>
                    `}`
    mainLaunchImage.setAttribute(
        'src',
        launchesArrayData[index]?.image?.image_url ?? '/images/launch-placeholder.png'
    );

    mainLaunchStatus.textContent = launchesArrayData[index].status?.abbrev ?? "TBD";
    //    console.log(launchesArrayData[index].image.image_url);

}

function fillLaunchGrid(mainIndex) {
    let box = ``;
    for (let i = 0; i < launchesArrayData.length; i++) {
        //console.log(i);
        if (i == mainIndex) continue;
        const [daysLeft, formattedDate, formattedTime] = HandleLaunchDate(i);
        box += `<div
            class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
            <div class="relative h-48 bg-slate-900/50 flex items-center justify-center">
${launchesArrayData[i].image?.image_url ?
                `            <img src="${launchesArrayData[i].image.image_url}" alt="${launchesArrayData[i].name}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" onerror="this.onerror=null; this.src='/images/launch-placeholder.png';" />`
                : `<i class="fa fa-rocket text-5xl text-slate-700"></i>`
            }
            
             
              <div class="absolute top-3 right-3">
                <span class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold">
                  ${launchesArrayData[i].status?.abbrev ?? "TBD"}
                </span>
              </div>
            </div>
            <div class="p-5">
              <div class="mb-3">
                <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
                  ${launchesArrayData[i].name}
                </h4>
                <p class="text-sm text-slate-400 flex items-center gap-2">
                  <i class="fas fa-building text-xs"></i>
                  ${launchesArrayData[i].launch_service_provider?.name ?? "Unknown"}
                </p>
              </div>
              <div class="space-y-2 mb-4">
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-calendar text-slate-500 w-4"></i>
                  <span class="text-slate-300">${formattedDate}</span>
                </div>
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-clock text-slate-500 w-4"></i>
                  <span class="text-slate-300">${formattedTime} UTC</span>
                </div>
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-rocket text-slate-500 w-4"></i>
                  <span class="text-slate-300">${launchesArrayData[i].rocket?.configuration?.name ?? "N/A"}</span>
                </div>
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                  <span class="text-slate-300 line-clamp-1">${launchesArrayData[i].pad?.location?.name ?? "Unknown"}</span>
                </div>
              </div>
              <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
                <button
                  class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
                  Details
                </button>
                <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                  <i class="far fa-heart"></i>
                </button>
              </div>
            </div>
          </div>`
    }
    launchesGrid.innerHTML = box;
}


//=====

//**** 3.Planets Section****
async function getPlanets() {
    try {
        var response = await fetch(`https://solar-system-opendata-proxy.vercel.app/api/planets`);
        var planets = await response.json();
        PlanetsData = planets.bodies;
        //console.log(PlanetsData);

        if (!response.ok) {
            throw new Error('Failed to fetch Launches');
        }
        fillMainPlanet('earth');
        showPlanetSectionData();
        clickablePlanets = document.querySelectorAll('.planet-card');
        for (let i = 0; i < clickablePlanets.length; i++) {
            clickablePlanets[i].addEventListener('click', function (e) {
                let clicked = e.currentTarget;
                let clickedPlanetID = clicked.getAttribute('data-planet-id');
                console.log(clickedPlanetID);
                fillMainPlanet(clickedPlanetID);
            })
        }


    }
    catch (error) {
        console.log(error);
        console.log("Planets error");
    }
}
function showPlanetSectionData() {
    var gridBox = ``;
    var compareBox = ``;
    //  console.log(planetColors[PlanetsData[i].englishName]);
    const earthMass = 5.972e24;
    for (let i = 0; i < PlanetsData.length; i++) {
        const planet = PlanetsData[i];
        const isEarth = planet.englishName === 'Earth';
        const isMercury = planet.englishName === 'Mercury';
        gridBox += `
            <div
            class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group"
            data-planet-id="${planet.englishName.toLowerCase()}" style="--planet-color: ${planetColors[planet.englishName]}" onmouseover="this.style.borderColor='${planetColors[planet.englishName] + '80'}'"
            onmouseout="this.style.borderColor='#334155'">
            <div class="relative mb-3 h-24 flex items-center justify-center">
              <img class="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
                src="${planet.image ?? `assets/images/${planet.englishName.toLowerCase()}.png`}" alt="${planet.englishName.toLowerCase()}" />
            </div>
            <h4 class="font-semibold text-center text-sm">${planet.englishName.toLowerCase()}</h4>
            <p class="text-xs text-slate-400 text-center">${planet.semimajorAxis ? `${(planet.semimajorAxis / 149_597_870.7).toFixed(2)} AU` : "N/A"}</p>
          </div>
        `;
        //-----------------------------
        compareBox += `
        <tr class="hover:bg-slate-800/30 transition-colors ${isEarth ? `bg-blue-500/5` : ""}">
                    <td class="px-4 md:px-6 py-3 md:py-4 sticky left-0 bg-slate-800 z-10">
                      <div class="flex items-center space-x-2 md:space-x-3">
                        <div class="w-6 h-6 md:w-8 md:h-8 rounded-full flex-shrink-0" style="background-color:${isMercury ? "#6b7280" : planetColors[planet.englishName]}">
                        </div>
                        <span class="font-semibold text-sm md:text-base whitespace-nowrap">${planet.englishName}</span>
                      </div>
                    </td>
                    <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">
                           ${planet.semimajorAxis ? (planet.semimajorAxis / 149_597_870.7).toFixed(2) : "N/A"}
                    </td >
                    <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">
                       ${planet.meanRadius ? (planet.meanRadius * 2).toLocaleString() : "N/A"}
                    </td>
                    <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">
                     ${planet.mass ? (planet.mass.massValue * Math.pow(10, planet.mass.massExponent) / earthMass).toFixed(3) : "N/A"}
                    </td>
                    <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">
                     ${planet.sideralOrbit ?
                planet.sideralOrbit < 365 ?
                    `${(planet.sideralOrbit).toFixed(0)} days` : `${(planet.sideralOrbit / 365).toFixed(1)} Years`
                : 'N/A'}
                    </td>
                    <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">
                       ${planet.moons ? planet.moons.length : 0}
                    </td>
                    <td class="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap">
                       <span class="px-2 py-1 rounded text-xs" style="background-color: ${planetTypeStyles[planet.type]?.bg || '#64748b80'}; color: ${planetTypeStyles[planet.type]?.color || '#e2e8f0'};">
                       ${planet.type || "N/A"}
                        </span>
                    </td>
                  </tr >
            `;
    }
    planetGrid.innerHTML = gridBox;
    planetComparisonTbody.innerHTML = compareBox;
}

function fillMainPlanet(name) {
    for (let i = 0; i < PlanetsData.length; i++) {
        if (PlanetsData[i].englishName.toLowerCase() === name.toLowerCase()) {
            //fill data
            planetMainImage.setAttribute('src', PlanetsData[i].image ?? `assets/images/${PlanetsData[i].englishName.toLowerCase()}.png`);
            planetMainName.textContent = PlanetsData[i].englishName;
            planetMainDescription.textContent = PlanetsData[i].description;
            planetMainRadius.textContent = PlanetsData[i].meanRadius
                ? `${PlanetsData[i].meanRadius.toFixed(0)} km`
                : "N/A";

            planetMainDistance.textContent = PlanetsData[i].semimajorAxis
                ? `${(PlanetsData[i].semimajorAxis / 1_000_000).toFixed(1)}M km`
                : "N/A";

            planetMainMass.textContent = PlanetsData[i].mass?.massValue && PlanetsData[i].mass?.massExponent
                ? `${PlanetsData[i].mass.massValue} × 10^${PlanetsData[i].mass.massExponent} kg`
                : "N/A";

            planetMainDensity.textContent = PlanetsData[i].density
                ? `${PlanetsData[i].density.toFixed(2)} g/cm³`
                : "N/A";

            planetMainOrbitalPeriod.textContent = PlanetsData[i].sideralOrbit
                ? `${PlanetsData[i].sideralOrbit.toFixed(2)} days`
                : "N/A";

            planetMainRotation.textContent = PlanetsData[i].sideralRotation
                ? `${PlanetsData[i].sideralRotation.toFixed(2)} hours`
                : "N/A";

            planetMainMoons.textContent = PlanetsData[i].moons?.length ?? "0";

            planetMainGravity.textContent = PlanetsData[i].gravity
                ? `${PlanetsData[i].gravity.toFixed(2)} m/s²`
                : "N/A";




            //Main Planet - Discovery Info
            planetMainDiscoverer.textContent = `${PlanetsData[i].discoveredBy || "Known since antiquity"}`;
            planetMainDiscoveryDate.textContent = `${PlanetsData[i].discoveryDate || "Ancient times"}`;
            planetMainBodyType.textContent = `${PlanetsData[i].bodyType || "Unknown"}`;
            planetMainVolume.textContent = (PlanetsData[i].vol.volValue && PlanetsData[i].vol.volExponent)
                ? `${PlanetsData[i].vol.volValue} × 10^${PlanetsData[i].vol.volExponent} km³`
                : "N/A";
            //Main Planet - Quick Facts
            planetMainFactsSection.innerHTML = `
                <li class="flex items-start">
                  <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                <span class="text-slate-300">
                Mass: ${PlanetsData[i].mass?.massValue && PlanetsData[i].mass?.massExponent
                    ? `${PlanetsData[i].mass.massValue} × 10^${PlanetsData[i].mass.massExponent} kg`
                    : "N/A"}
                </span>
                </li>
                <li class="flex items-start">
                  <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                  <span class="text-slate-300">
                    Surface gravity: ${PlanetsData[i].semimajorAxis ? `${(PlanetsData[i].semimajorAxis / 1_000_000).toFixed(1)} m/s²` : "N/A"}
                </span>

                </li>
                <li class="flex items-start">
                  <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                  <span class="text-slate-300">Density: ${PlanetsData[i].density ? `${PlanetsData[i].density}g/cm³` : `N/A`} </span>
                </li>
                <li class="flex items-start">
                  <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                  <span class="text-slate-300">Axial tilt: ${PlanetsData[i].axialTilt ? `${PlanetsData[i].axialTilt}°` : `N/A`}</span>
                </li>

            `;
            //Main Planet -  Orbital Characteristics
            planetMainPerihelion.textContent = PlanetsData[i].perihelion
                ? `${(PlanetsData[i].perihelion / 1_000_000).toFixed(1)}M km`
                : "N/A";

            planetMainAphelion.textContent = PlanetsData[i].aphelion
                ? `${(PlanetsData[i].aphelion / 1_000_000).toFixed(1)}M km`
                : "N/A";

            planetMainEccentricity.textContent = `${PlanetsData[i].eccentricity || "N/A"}`;

            planetMainInclination.textContent = PlanetsData[i].inclination
                ? `${PlanetsData[i].inclination.toFixed(2)}°`
                : "N/A";

            planetMainAxialTilt.textContent = PlanetsData[i].axialTilt
                ? `${PlanetsData[i].axialTilt.toFixed(2)}°`
                : "N/A";

            planetMainTemp.textContent = PlanetsData[i].avgTemp
                ? `${PlanetsData[i].avgTemp.toFixed(2)}°C`
                : "N/A";

            planetMainEscape.textContent = PlanetsData[i].escape
                ? `${(PlanetsData[i].escape / 1000).toFixed(2)} km/s`
                : "N/A";
        }
    }
}

// function showPlanetGrid() {
//     var gridBox = ``;
//     for (let i = 0; i < PlanetsData.length; i++) {
//         const planet = PlanetsData[i];
//         gridBox += `
//             <div
//             class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group"
//             data-planet-id="${planet.englishName.toLowerCase()}" style="--planet-color: ${planetColors[planet.englishName]}" onmouseover="this.style.borderColor='${planetColors[planet.englishName] + '80'}'"
//             onmouseout="this.style.borderColor='#334155'">
//             <div class="relative mb-3 h-24 flex items-center justify-center">
//               <img class="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
//                 src="${planet.image ?? `assets/images/${planet.englishName.toLowerCase()}.png`}" alt="${planet.englishName.toLowerCase()}" />
//             </div>
//             <h4 class="font-semibold text-center text-sm">${planet.englishName.toLowerCase()}</h4>
//             <p class="text-xs text-slate-400 text-center">${PlanetsData[i].semimajorAxis ? `${(PlanetsData[i].semimajorAxis / 149_597_870.7).toFixed(2)} AU` : "N/A"}</p>
//           </div>
//         `;
//     }

//     planetGrid.innerHTML = gridBox;
// }


// function ComparePlanets() {
//     box = ``;
//     //  console.log(planetColors[PlanetsData[i].englishName]);

//     const earthMass = 5.972e24;
//     for (let i = 0; i < PlanetsData.length; i++) {
//         const isEarth = PlanetsData[i].englishName === 'Earth';
//         box += `
//         <tr class="hover:bg-slate-800/30 transition-colors ${isEarth ? `bg-blue-500/5` : ""}">
//                     <td class="px-4 md:px-6 py-3 md:py-4 sticky left-0 bg-slate-800 z-10">
//                       <div class="flex items-center space-x-2 md:space-x-3">
//                         <div class="w-6 h-6 md:w-8 md:h-8 rounded-full flex-shrink-0" style="background-color:${planetColors[PlanetsData[i].englishName]}">
//                         </div>
//                         <span class="font-semibold text-sm md:text-base whitespace-nowrap">${PlanetsData[i].englishName}</span>
//                       </div>
//                     </td>
//                     <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">
//                            ${PlanetsData[i].semimajorAxis ? (PlanetsData[i].semimajorAxis / 149_597_870.7).toFixed(2) : "N/A"}
//                     </td >
//                     <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">
//                        ${PlanetsData[i].meanRadius ? (PlanetsData[i].meanRadius * 2).toLocaleString() : "N/A"}
//                     </td>
//                     <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">
//                      ${PlanetsData[i].mass ? (PlanetsData[i].mass.massValue * Math.pow(10, PlanetsData[i].mass.massExponent) / earthMass).toFixed(3) : "N/A"}
//                     </td>
//                     <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">
//                      ${PlanetsData[i].sideralOrbit ?
//                 PlanetsData[i].sideralOrbit < 365 ?
//                     `${(PlanetsData[i].sideralOrbit).toFixed(0)} days` : `${(PlanetsData[i].sideralOrbit / 365).toFixed(1)} Years`
//                 : 'N/A'}
//                     </td>
//                     <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">
//                        ${PlanetsData[i].moons ? PlanetsData[i].moons.length : 0}
//                     </td>
//                     <td class="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap">
//                        <span class="px-2 py-1 rounded text-xs" style="background-color: ${planetTypeStyles[PlanetsData[i].type]?.bg || '#64748b80'}; color: ${planetTypeStyles[PlanetsData[i].type]?.color || '#e2e8f0'};">
//                        ${PlanetsData[i].type || "N/A"}
//                         </span>
//                     </td>
//                   </tr >
//             `;
//     }

//     planetComparisonTbody.innerHTML = box;
// }



//=====================================================================



