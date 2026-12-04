import StoryHero from '../components/story/StoryHero.jsx';
import UpcomingEvents from '../components/events/UpcomingEvents.jsx';
import PartyRequest from '../components/events/PartyRequest.jsx';
import SweetMoments from '../components/events/SweetMoments.jsx';
import './Events.css';

export default function Events() {
  return (
    <>
      <StoryHero
        title="Workshops & Events"
        text="From cookie decorating to private baking parties, join us for sweet, hands-on experiences made for cookie lovers of all ages."
        waveColor="var(--color-cream-deep)"
      />
      <UpcomingEvents />
      <PartyRequest />
      <SweetMoments />
    </>
  );
}
