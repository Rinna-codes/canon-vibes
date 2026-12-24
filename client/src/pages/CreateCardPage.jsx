import React, {useEffect, useState} from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import canonBurst from '../assets/canon-vibes-burst.svg';
import SpeechBubble from '../components/SpeechBubble.jsx';

function CreateCardForm() {
    const [formData, setFormData] = useState({
        superheroName: '',
        characterRealName: '',
        comicVineID: '',
        characterImage: '',
        spotifyPlaylist: '',
        vibeTags: [],
        characterQuote: '',
        fanficNotes: '',
        mediaPoster: '',
        personalReview: '',
        characterVersion: '',
        moodBoard: []
    });

    const [searchQuery, setSearchQuery] = useState(''); // to save the search query for a charater
    const [searchResult, setSearchResult] = useState([]); // to save the array of characters from users search query
    const { id } = useParams(); // to dynamically extract card id value from URL

    useEffect(() => {
    if (id) {
        const fetchCard = async () => {
            try {
                const response = await fetch(`/api/cards/${id}`, {
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem('token')}`
                    }
                });
                const result = await response.json();
                setFormData(result.card);
            } catch (err) {
                console.error(err);
            }
        };
        fetchCard();
    }
    }, [id]);

    const handleSearch = async (e) => {
        // fetches the search query with the token at the header
        // store the results in the searchResult list 
        e.preventDefault();

        try {
            const response = await fetch(`/api/characters/search?name=${searchQuery}`, {
                method: 'GET',
                headers: {
                    'Content-Type' : 'application/json'
                },
            });

            if (!response.ok) {
                throw new Error('Network response is NOT okay');
            }

            const data = await response.json();
            setSearchResult(data); // saves the several results into the list
        } catch (error) {
            console.error('Error in fetching the search results, sorry!');
        }
    };

    const handleSelectCharacter = (character) => {
        setFormData(prev => ({
            ...prev, // spread the exisiting state, keeping everything already in formData

            // but replace these specific fields, will update when user searches for character
            superheroName: character.name,
            characterRealName: character.real_name,
            comicVineID: character.id,
            characterImage: character.image.medium_url,
        }));

        setSearchResult([]);
    };
    
    const handleSubmit = async (event) => {
        // sends the formData to the fetch call endpoint with token 
        // redirect user to the dashboard page when card creation is successful 
        event.preventDefault();

        const method = id ? 'PUT' : 'POST';
        const url = id ? `/api/cards/${id}` : '/api/cards';

        try {
            const response = await fetch(url, {
            method,
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify(formData)
            });

            if (!response.ok) {
                throw new Error('Failed to create card');
            }

            const data = await response.json();
            navigate('/dashboard')
        } catch (error) {
            console.error(error);
        }
    };

    const handleChange = (e) => { // generic object handler for all fields
        const {name, value} = e.target; // follows "formData, setFormData"
        setFormData({...formData, [name] : value}); // [name] is dynamic, use whichever field name is updated ONLY
    };

    const navigate = useNavigate()

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        navigate('/login');
    };
  
    const navItems = [
      {Label: "Dashboard", to: "/dashboard"},
      {Label: "Home", to: "/"},
      {Label: "My Cards", to: "/"},
      {Label: "Log Out", action: handleLogout },
    ];

    const pageForm = {
        webPageGrid: 'bg-white py-12 sm:py-5',
        panelContainer: 'mx-auto max-m-7xl px-6 lg:px-8',
        panelGrid: 'grid grid-cols-1 gap-3 lg:grid-cols-7'
    };

    const panelBaseFormat = 'flex flex-col gap-3 rounded-lg border-5 border-black shadow-[3px_3px_0_#111] p-6';


    const comicPanels = {
        pageTitlePanel: 'relative flex h-55 min-h-45 flex-col items-center justify-center rounded-lg bg-[#CDB4DB] border-5 border-black shadow-[3px_3px_0_#111] px-8 py-10 lg:col-span-4',
        navHeaderPanel: 'flex flex-col min-h-45 flex-wrap items-center justify-center gap-x-4 gap-y-3 rounded-lg bg-[#A2D2FF] border-5 border-black shadow-[3px_3px_0_#111] sm:flex-row lg:col-span-3',
        searchCharPanel: `${panelBaseFormat} bg-[#A2D2FF] lg:col-span-4`,
        charSelectionPanel: `${panelBaseFormat} bg-[#FFC8DD] lg:col-span-3`,
        musicPlaylistPanel: `${panelBaseFormat} bg-[#CDB4DB] lg:col-span-4`,
        charDetailsPanel: `${panelBaseFormat} bg-[#BDE0FE] lg:col-span-3`,
        userNotesPanel: `${panelBaseFormat} bg-[#FFC8DD] lg:col-span-5`,
        posterPanel: `${panelBaseFormat} bg-[#FFAFCC] lg:col-span-2`,
        actionPanel: `${panelBaseFormat} bg-[#F7E96B] lg:col-span-7`
    };

    const comicWording = {
        appTitle: 'relative z-10 -rotate-20 font-comic text-6xl text-white [-webkit-text-stroke:2px_black] text-shadow-[5px_5px_0_#000]',
        navText: 'text-3xl font-comic text-white transition-colors group-hover:text-black group-focus-within:text-black after:absolute after:inset-0 after:content-[""]',
        navTextCurrent: 'text-3xl font-comic text-black after:absolute after:inset-0 after:content-[""]',
        navHoverLinks: 'group relative transition duration-200 ease-out motion-safe:hover:scale-110 motion-safe:focus-within:scale-110 motion-safe:active:scale-95',
        titleBurst: 'absolute inset-0 h-55 w-full scale-96 object-contain'
    };

    return (
        <div className={pageForm.webPageGrid}>
            <div className={pageForm.panelContainer}>
                <div className={pageForm.panelGrid}>

                    {/*Page title panel*/}
                    <div className={comicPanels.pageTitlePanel}>
                        <img src={canonBurst} alt="" className={comicWording.titleBurst}/>
                        <h1 className={comicWording.appTitle}> 
                            {id ? 'Edit Card' : 'Create Card'}
                        </h1>
                    </div>

                    {/* Navigation links panel */}
                    <div className={comicPanels.navHeaderPanel}>
                        {navItems.map((item) => (
                            <div key={item.Label} className={comicWording.navHoverLinks}>
                                <SpeechBubble padding='px-6 py-4'>
                                    {item.action ? (
                                        <button
                                        type="button"
                                        onClick={item.action}
                                        className={`${comicWording.navText} cursor-pointer bg-transparent border-none`}>
                                            {item.Label}
                                        </button>
                                    ) : (
                                        <Link
                                        to={item.to}
                                        className={item.current ? comicWording.navTextCurrent : comicWording.navText}>
                                            {item.Label}
                                        </Link>
                                    )}
                                </SpeechBubble>
                            </div>
                        ))}
                    </div>

                    {/* Character search panel */}
                    <div className={comicPanels.searchCharPanel}>
                        <input
                        type="text"
                        value = {searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search characers..."
                        />
                        <button onClick={handleSearch}>Search</button>

                        {/* Shows the result from query search */}
                        <ul>
                            {searchResult.map(character => (
                                <li key={character.id} onClick={() => handleSelectCharacter(character)}>{character.name}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Selected character panel */}
                    <div className={comicPanels.charSelectionPanel}>
                        {formData.superheroName ? (
                            <div>
                                <h2> Character Selected: {formData.superheroName}</h2>
                            </div>
                        ) : (
                            <p>No character selected yet.</p>
                        )}
                    </div>

                    {/* Music spotify playlist panel */}
                    <div className={comicPanels.musicPlaylistPanel}>
                        <input name="spotifyPlaylist"
                        value = {formData.spotifyPlaylist}
                        onChange={handleChange}
                        placeholder="Embedding Spotify Playlist Link"/>
                    </div>

                    {/* Character details panel */}
                    <div className={comicPanels.charDetailsPanel}>
                        <input name="characterVersion"
                        value = {formData.characterVersion}
                        onChange={handleChange}
                        placeholder="Version of Character"/>

                        <input name="characterQuote"
                        value = {formData.characterQuote}
                        onChange={handleChange}
                        placeholder = "Quote for Character"/>
                    </div>

                    {/* Users notes and review panel */}
                    <div className={comicPanels.userNotesPanel}>
                        <textarea name="fanficNotes"
                        value = {formData.fanficNotes}
                        onChange={handleChange}
                        placeholder = "Your Notes"/>

                        <textarea name="personalReview"
                        value = {formData.personalReview}
                        onChange={handleChange}
                        placeholder = "Personal Review"/>
                    </div>

                    {/* Character poster panel */}
                    <div className={comicPanels.posterPanel}>
                        <input name="mediaPoster"
                        value = {formData.mediaPoster}
                        onChange={handleChange}
                        placeholder = "Poster"/>
                    </div>

                    {/* Submit button */}
                    <div className={comicPanels.actionPanel}>
                        <button onClick={handleSubmit}>{id ? 'Update Card' : 'Create Card'}</button>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default CreateCardForm;