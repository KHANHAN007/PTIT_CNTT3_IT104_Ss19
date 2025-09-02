import React from 'react'

function Ex07() {
    const targetRef = React.useRef<HTMLDivElement>(null);

    const handleClick = () => {
        targetRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <div>
            <button onClick={handleClick}>Scroll to Target</button>
            <div style={{ height: "100vh" }}>
                Slow-motion video of a singing male katydid Conocephalus fuscus. Many crickets sing at ultrasonic frequencies inaudible to human. This video has been slowed down by a factor of four. By slowing it down, the singing sound becomes audible to humans.


                Problems playing the file?
                RSS feedPrevious Media of the day
                Participating
                Log in Create account
                Browsing?
                Please use the search box at the top of this page or the links to the right. Feel free to subscribe to our syndicated feeds.
                Using?
                To fulfill the free license requirements, please read our Reuse guide. You can also request a file.
                Identifying?
                Have a browse through Category:Unidentified subjects. If you find something you can identify, adjust the file's categories and depicts statements in structured data.
                Creating?
                Check out all you need to know at our Contributing your own work guide.
                and more!
                Discussion?
                See the list of discussion pages.
                To explore more ways you can contribute to this project, check out the Community Portal.
                Wiki Loves Earth

                Upload your photographs of natural heritage for Wiki Loves Earth 2025. Learn more about the contest!
                Monthly photo challenge

                Take some photos and upload them to meet our monthly thematic challenge, get inspiration and try new subjects! Learn more about the challenges!
                Check out this month's challenges
                Highlights
                If you are browsing Commons for the first time, you may want to start with Featured pictures, Quality images, Valued images or Featured media.

                You can also see some work created by our highly skilled contributors in Meet our photographers and Meet our illustrators. You may also be interested in Picture of the Year.

                Content
                By topic
                Nature

                AnimaliaFossilsLandscapesMarine organismsPlantaeWeather
                Society  Culture

                ArtBeliefEntertainmentEventsFlagsFoodHistoryLanguageLiteratureMusicObjectsPeoplePlacesPoliticsSports
                Science

                AstronomyBiologyChemistryEarth sciencesMathematicsMedicinePhysicsTechnology
                Engineering

                ArchitectureChemicalCivilElectricalEnvironmentalGeophysicalMechanicalProcess
                Images from August 29



                Wikimedia Commons is part of the non-profit, multilingual, free-content Wikimedia family.

                Wikipedia
                Encyclopedia

                Wikinews
                Open journalism

                Wiktionary
                Dictionary & thesaurus

                Wikibooks
                Textbooks & manuals

                Wikiquote
                Quotations

                Wikispecies
                Species directory

                Wikiversity
                Learning resources

                Wikivoyage
                Travel guide

                Wikisource
                Source texts

                Wikidata
                Knowledge base

                MediaWiki
                Wiki software development

                Wikifunctions
                Library of functions

                Meta-Wiki
                Coordination
                AfrikaansAlemannischaragonésÆngliscअंगिकाالعربيةasturianuаварBasa BaliBoarischбеларускаябеларуская (тарашкевіца)българскиभोजपुरीBanjarবাংলাbrezhonegbosanskicatalà閩東語 / Mìng-dĕ̤ng-ngṳ̄کوردیčeštinaCymraegdanskDeutschZazakiΕλληνικάEnglishEsperantoespañoleestieuskaraestremeñuفارسیsuomiføroysktfrançaisFryskGaeilgegalegoἈρχαία ἑλληνικὴગુજરાતી客家語 / Hak-kâ-ngîעבריתहिन्दीhrvatskihornjoserbscemagyarհայերենinterlinguaBahasa Indonesiaíslenskaitaliano日本語Jawaქართულიқазақшаភាសាខ្មែរಕನ್ನಡ한국어조선말kurdîLatinaLëtzebuergeschlietuviųlatviešuमैथिलीMalagasyмакедонскиമലയാളംꯃꯤꯇꯩ ꯂꯣꯟमराठीBahasa MelayuMaltiMirandésမြန်မာဘာသာمازِرونیNāhuatlNapulitanoPlattdüütschNedersaksiesनेपालीNederlandsnorsk nynorsknorskoccitanଓଡ଼ିଆиронਪੰਜਾਬੀKapampanganPicardpolskiپنجابیprūsiskanپښتوportuguêsRuna Simiromânăрусскийसंस्कृतम्ᱥᱟᱱᱛᱟᱲᱤsardusicilianuScotssrpskohrvatski / српскохрватскиසිංහලSimple EnglishslovenčinaslovenščinaSoomaaligashqipсрпски / srpskiSeelterskSundasvenskaꠍꠤꠟꠐꠤślůnskiதமிழ்తెలుగుтоҷикӣไทยTagalogTürkçeудмуртукраїнськаاردوvènetoTiếng ViệtVolapükWinarayייִדישYorùbá粵語文言中文閩南語 / Bân-lâm-gí
                This page was last edited on 19 June 2025, at 14:46.
                Files are available under licenses specified on their description page. All structured data from the file namespace is available under the Creative Commons CC0 License; all unstructured text is available under the Creative Commons Attribution-ShareAlike License; additional terms may apply. By using this site, you agree to the Terms of Use and the Privacy Policy.
            </div>
            <div ref={targetRef}>Target Element</div>
        </div>
    )
}

export default Ex07
