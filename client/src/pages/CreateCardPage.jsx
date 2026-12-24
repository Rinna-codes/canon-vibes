import React, {useEffect, useState} from 'react';
import { useNavigate} from 'react-router-dom';
import { useParams } from 'react-router-dom';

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
  
    const NavItems = [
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
        searchCharacterPanel: `${panelBaseFormat} bg-[#A2D2FF] lg:col-span-4`,
        characterSelectionPanel: `${panelBaseFormat} bg-[#FFC8DD] lg:col-span-3`,
        playlistPanel: `${panelBaseFormat} bg-[#CDB4DB] lg:col-span-4`,
        detailsPanel: `${panelBase} bg-[#BDE0FE] lg:col-span-3`,
        notesPanel: `${panelBase} bg-[#FFC8DD] lg:col-span-5`,
        posterPanel: `${panelBase} bg-[#FFAFCC] lg:col-span-2`,
        actionPanel: `${panelBase} bg-[#F7E96B] lg:col-span-7`
    };



    return (
        <div>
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

            {formData.superheroName && (
                <div>
                    <h2> Character Selected: {formData.superheroName}</h2>
                </div>
            )}

            <input name="spotifyPlaylist"
            value = {formData.spotifyPlaylist}
            onChange={handleChange}
            placeholder="Embedding Spotify Playlist Link"/>

            <input name="characterVersion"
            value = {formData.characterVersion}
            onChange={handleChange}
            placeholder="Version of Character"/>

            <input name="characterQuote"
            value = {formData.characterQuote}
            onChange={handleChange}
            placeholder = "Quote for Character"/>

            <textarea name="fanficNotes"
            value = {formData.fanficNotes}
            onChange={handleChange}
            placeholder = "Your Notes"/>

            <input name="mediaPoster"
            value = {formData.mediaPoster}
            onChange={handleChange}
            placeholder = "Poster"/>

            <textarea name="personalReview"
            value = {formData.personalReview}
            onChange={handleChange}
            placeholder = "Personal Review"/>

            <button onClick={handleSubmit}>{id ? 'Update Card' : 'Create Card'}</button>
        </div>
    );
}

export default CreateCardForm;