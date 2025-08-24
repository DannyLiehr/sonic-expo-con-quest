import React from 'react';
import Achievements from './components/Achievements';

const App = () => {
    return (
        <div>
            <h1>Sonic Expo - Con Quest</h1>
            <p>This is a mini game to log "achievements" during Sonic Expo. Until 2026's schedule is announced, this will use 2025's schedule. There's no prize for doing this, nor is there a requirement to do all of these.</p>
            <Achievements />
        </div>
    );
};

export default App;
