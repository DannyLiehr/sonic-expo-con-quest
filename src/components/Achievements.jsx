import React, { useEffect, useState } from 'react';

const defaultAchievements = [
    { alias: "meetjason", title: "Meet Jason Griffith", description: "Meet the voice actor of Sonic!", completed: false, day: "All" },
    { alias: "meetpete", title: "Meet Pete Capella", description: "Meet the voice actor of Silver!", completed: false, day: "All" },
    { alias: "winprize", title: "Win a prize at the SEGA Stamp rally", description: "Participate in the SEGA Stamp rally and win a prize!", completed: false, day: "All"},
    { alias: "opening", title: "Let the Expo Begin!", description: "Attend the Opening Ceremony.", completed: false, day: "Friday"},
    { alias: "vaqa", title: "Any Questions?", description: "Attend the Voice Actor Q&A.", completed: false, day: "Saturday"},
    { alias: "closing", title: "Until Next Time.", description: "Attend the Closing Ceremony.", completed: false, day: "Sunday"},
];

const groupAchievementsByDay = (achievements) => {
    return achievements.reduce((acc, achievement) => {
        const { day } = achievement;
        if (!acc[day]) {
            acc[day] = [];
        }
        acc[day].push(achievement);
        return acc;
    }, {});
};

const Achievements = () => {
  const [achievements, setAchievements] = useState(defaultAchievements);

  const saveAchievements = (achievements) => {
    localStorage.setItem('achievements', JSON.stringify(achievements));
  };

  const updateAchievement = (alias) => {
      const updatedAchievements = achievements.map(achievement => 
          achievement.alias === alias ? { ...achievement, completed: !achievement.completed } : achievement
      );
      setAchievements(updatedAchievements);
      saveAchievements(updatedAchievements);
  };
  
  // Group achievements by day
  const groupedAchievements = groupAchievementsByDay(achievements);

  const handleToggle = (alias) => {
      updateAchievement(alias);
  };

  return (
      <div>
          <h1>Achievements</h1>
          {Object.keys(groupedAchievements).map(day => (
              <div key={day}>
                  <h2>{day}</h2>
                      {groupedAchievements[day].map(achievement => (
                          <div key={achievement.alias} className={`achievement ${achievement.completed ? 'completed' : ''}`}>
                              <dt>{achievement.title} <button onClick={() => handleToggle(achievement.alias)}> {achievement.completed ? "↩️" : "✅"} </button></dt>
                              <dd>{achievement.description}</dd>
                          </div>
                      ))}
              </div>
          ))}
      </div>
  );
};


export default Achievements;
