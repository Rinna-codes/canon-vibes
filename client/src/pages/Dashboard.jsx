import React, {useState, useEffect} from 'react';
import CardPreview from '../components/CardPreview'; 
import { useNavigate } from 'react-router-dom';
import canonBurst from '../assets/canon-vibes-burst.svg';

const DashboardPage = () => {
    // create a state variable with a empty array 
    // fetch the cards relative path with useEffect with the token in the header
    // store response in card state variable

    const [cards, setCards] = useState([]);
    const [refresh, setRefresh] = useState(0); // for dashboard to refetch cards after deleting a card
    const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/cards', {
            headers: {
                'Authorization' : `Bearer ${localStorage.getItem('token')}`
            }
        });
        const result = await response.json();
        setCards(result); // store/save in state
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    };

    fetchData();
  }, [refresh]); // refresh the page after any changes to the cards on dashboard

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    navigate('/login');
  };

  const pageForm = {
        webPageGrid: 'bg-white py-12 sm:py-5',
        panelContainer:'mx-auto max-w-7xl px-6 lg:px-8',
        panelGrid: 'grid grid-cols-1 gap-3 lg:grid-cols-7'
    };

    const comicPanels = {
        topLeftPanel: 'relative flex min-h-45 h-55 flex-col items-center justify-center rounded-lg bg-[#CDB4DB] border-5 border-black px-8 py-10 sm:col-span-4'
    };

    const comicWording = {
        appTitle: 'relative z-10 -rotate-20 font-comic text-6xl text-white [-webkit-text-stroke:2px_black] text-shadow-[5px_5px_0_#000]'
    };

    const formStyles = {
        titleBurst: 'absolute inset-0 h-55 w-full scale-96 object-contain'
    };

  return (
    <div className={pageForm.webPageGrid}>
      <div className={pageForm.panelContainer}>
        <div className={pageForm.panelGrid}>

          {/* top left panel, title of dashboard page */}
          <div className={comicPanels.topLeftPanel}>
              <img src={canonBurst} alt="" className={formStyles.titleBurst}/>
              <p className={comicWording.appTitle}>
                  Canon Vibes</p>
          </div>


          <button onClick={() => navigate('/create')}>Create a Card</button>

          {cards.map(card => (
              <CardPreview key={card._id} card={card} onDelete={() => setRefresh(prev => prev + 1)}/> // passs functions and card object as prop
          ))}

          <p>You currently have {cards.length} Soundtrack Card(s)</p>
          {cards.length === 0 &&
            <p>You universe is waiting. Create your first Soundtrack Card</p>}

          <button onClick={handleLogout}>Log Out</button>
        </div>
      </div>
    </div>
  );

};

export default DashboardPage;