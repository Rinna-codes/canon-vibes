import React, {useState, useEffect} from 'react';
import CardPreview from '../components/CardPreview'; 
import { useNavigate, Link} from 'react-router-dom';
import canonBurst from '../assets/canon-vibes-burst.svg';
import SpeechBubble from '../components/SpeechBubble.jsx';

// TODO: Need to create a card collection and home page and add to dashboard navigation links

const DashboardPage = () => {
    // create a state variable with a empty array 
    // fetch the cards relative path with useEffect with the token in the header
    // store response in card state variable

    const [cards, setCards] = useState([]);
    const [refresh, setRefresh] = useState(0); // for dashboard to refetch cards after deleting a card
    const [startIndex, setStartIndex] = useState(0);
    const cardsPerPage = 3; 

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

  // Pages through only three sets of cards to preview to user
  const handleNext = () => {
    if (startIndex + cardsPerPage < cards.length) {
      setStartIndex(prev => prev + cardsPerPage);
    }
  };

  // Pages through the previous set of cards to preview to user
  const handlePrev = () => {
    if (startIndex - cardsPerPage >= 0) {
      setStartIndex(prev => prev - cardsPerPage);
    }
  };

  const handleDeleteCard = () => {
    if (startIndex > 0 && startIndex >= cards.length - 1) {
      setStartIndex(prev => Math.max(0, prev - cardsPerPage));
    }
    setRefresh(prev => prev + 1); // trigger a refresh to refetch cards after deletion
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    navigate('/login');
  };
  
  const dashboardNavItems = [
      {Label: "Create", to: "/create", current: true},
      {Label: "Home", to: "/"},
      {Label: "My Cards", to: "/"},
      {Label: "Log Out", action: handleLogout },
  ];

  const pageForm = {
        webPageGrid: 'bg-white py-12 sm:py-5',
        panelContainer:'mx-auto max-w-7xl px-6 lg:px-8',
        panelGrid: 'grid grid-cols-1 gap-3 lg:grid-cols-7'
  };

  const comicPanels = {
      pageTitlePanel: 'relative flex min-h-45 h-55 flex-col items-center justify-center rounded-lg bg-[#CDB4DB] border-5 border-black shadow-[3px_3px_0_#111] px-8 py-10 sm:col-span-4',
      navHeaderPanel: 'flex min-h-45 flex-col flex-wrap items-center justify-center gap-5 rounded-lg bg-[#A2D2FF] border-5 border-black shadow-[3px_3px_0_#111] gap-x-4 gap-y-3 sm:flex-row lg:col-span-3',
      cardCreationPanel: 'relative flex min-h-45 h-70 flex-col items-center justify-center rounded-lg bg-[#FFC8DD] border-5 border-black shadow-[3px_3px_0_#111] px-8 py-10 sm:col-span-5',
      cardCollectionPanel: 'flex flex-col place-item-center rounded-lg bg-[#BDE0FE] border-5 border-black shadow-[3px_3px_0_#111] gap-5 p-9 lg:col-span-5',
      cardStatusPanel: 'flex flex-row items-center justify-center h-15 min-h-20 rounded-lg bg-[#F7E96B] border-5 border-black shadow-[3px_3px_0_#111] gap-5 p-5 col-span-2'
  };

  const comicWording = {
      pageTitle: 'relative z-10 -rotate-20 font-comic text-6xl text-white [-webkit-text-stroke:2px_black] text-shadow-[5px_5px_0_#000]',
      navText: 'text-3xl font-comic text-white transition-colors group-hover:text-black group-focus-within:text-black after:absolute after:inset-0 after:content-[""]',
      navHoverLinks: 'group relative transition duration-200 ease-out motion-safe:hover:transition-y-1 motion-safe:hover:scale-110 motion-safe:focus-within:scale-110 motion-safe:active:scale-95',
      cardTitleHeader: 'mb-6 my-3 text-5xl font-comic text-black',
      subText: 'mt-1 mb-8 font-sans text-base text-black/80',
  };

  const formStyles = {
      titleBurst: 'absolute inset-0 h-55 w-full scale-96 object-contain',
      link: 'font-comic font-bold text-black underline hover:text-white',
      label: 'mb-6 rounded-lg border-4 border-black bg-[#F7E96B] px-4 py-2 font-comic font-bold text-black text-3xl',
      cardsPageBtn: 'rounded-lg border-black bg-[#F7E96B] px-5 py-2 font-comic text-2xl font-bold text-black shadow-[3px_3px_0_#111] transition hover:bg-[#FFC8DD] active:translate-y-0.5 disabled:opacity-40 disabled:pointer-events-none'
  };

  return (
    <div className={pageForm.webPageGrid}>
      <div className={pageForm.panelContainer}>
        <div className={pageForm.panelGrid}>

          {/* top left panel, title of dashboard page */}
          <div className={comicPanels.pageTitlePanel}>
              <img src={canonBurst} alt="" className={formStyles.titleBurst}/>
              <p className={comicWording.pageTitle}>
                  Dashboard</p>
          </div>

          {/* top right panel, navigation links */}
          <div className={comicPanels.navHeaderPanel}>
              {dashboardNavItems.map((x) => (
                  <div key={x.Label} className={comicWording.navHoverLinks}>
                      <SpeechBubble padding='px-6 py-4'>
                        {x.action ? (
                          <button
                          type="button"
                          onClick={x.action}
                          className={`${comicWording.navText} cursor-pointer bg-transparent border-none`}>

                            {x.Label}
                          </button>
                          ): (
                          <Link to={x.to} className={comicWording.navText}>
                              {x.Label}
                          </Link>
                          )}
                      </SpeechBubble>
                  </div>
              ))}
          </div>

          {/*Card creation panel*/}
          <div className={comicPanels.cardCreationPanel}>
            <h2 className={comicWording.cardTitleHeader}>Welcome Back, {localStorage.getItem('username')}!</h2>
            <p className={comicWording.subText}>Your cannons are humming. Ready for the next issue?</p>  
            <button className={formStyles.label} onClick={() => navigate('/create')}>Create a Soundtrack Card</button>
          </div>

          {/*Card Status panel*/}
          <div className={comicPanels.cardStatusPanel}>
            <p className='text-2xl font-comic text-black'>Total Soundtrack Cards: {cards.length}</p>
            {cards.length === 0 && <p>Your universe is waiting. Create your first Card</p>}
          </div>
            
          {/*Card collection/preview panel */}
          <div className={comicPanels.cardCollectionPanel}> 
            <h1 className={comicWording.cardTitleHeader}> My Cards</h1>
            <div className='grid grid-col sm:grid-cols-2 md:grid-cols-3 place-items-center gap-10 min-w-2xl'>   
              {cards.slice(startIndex, startIndex + cardsPerPage).map (card => (
                <CardPreview key={card._id} card={card} onDelete={handleDeleteCard}/>))}
            </div>
          
            {cards.length > cardsPerPage && (
              <div className='flex items-center justify-between pt-4 w-full'>
                <button onClick={handlePrev} disabled={startIndex === 0} className={formStyles.cardsPageBtn}>
                  Prev
                </button>

                <span className='font-comic text-xl font-bold text-black'>
                  Page {Math.floor(startIndex / cardsPerPage) + 1} of {Math.ceil(cards.length / cardsPerPage)}
                </span>

                <button onClick={handleNext} disabled={startIndex + cardsPerPage >= cards.length} className={formStyles.cardsPageBtn}>
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

};

export default DashboardPage;