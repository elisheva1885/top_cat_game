import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Box, Avatar, Typography, Paper } from '@mui/material';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';

const Leaderboard = () => {
  const [topUsers, setTopUsers] = useState([]);
  const [bottomUsers, setBottomUsers] = useState([]);
  const [timeLeft, setTimeLeft] = useState('34:21:56');

  const getTopUsers = async () => {
    try {
      const res = await axios.get('http://localhost:8000/users/10/top');
      console.log(res.data);
      setTopUsers(res.data);
    } catch {
      console.log("error in getting top users");
    }
  };

  const getBelowUsers = async () => {
    try {
      const res = await axios.get('http://localhost:8000/users/3/lowest');
      console.log(res.data);
      setBottomUsers(res.data);
    } catch {
      console.log("error in getting below users");
    }
  };

  useEffect(() => {
    getTopUsers();
    getBelowUsers();
  }, []);

  const getPodiumOrder = () => {
    if (bottomUsers.length < 3) return bottomUsers;
    return [bottomUsers[1], bottomUsers[0], bottomUsers[2]]; // 2nd, 1st, 3rd
  };

  const getCrownIcon = (position) => {
    const styles = {
      1: { color: '#FFD700', fontSize: '48px' },
      2: { color: '#C0C0C0', fontSize: '40px' },
      3: { color: '#CD7F32', fontSize: '36px' }
    };
    return styles[position] || styles[3];
  };

  return (
    <Box sx={styles.container}>
      <Paper sx={styles.paper} elevation={8}>
        {/* Header */}
        <Box sx={styles.header}>
          <EmojiEventsIcon sx={styles.trophyIcon} />
          <Typography variant="h4" sx={styles.headerTitle}>
            Top Cats!
          </Typography>
          <Box sx={styles.closeButton}>×</Box>
        </Box>

        {/* Rewards Section */}
        {/* <Box sx={styles.rewardsSection}>
          <Box sx={styles.rewardBox}>
            <EmojiEventsIcon sx={{ color: '#FFD700', fontSize: '32px' }} />
            <Typography sx={styles.rewardTitle}>Top 15</Typography>
            <Box sx={styles.rewardItems}>
              <Box sx={styles.rewardItem}>
                <Box sx={styles.gemIcon}>💎</Box>
                <Typography>100</Typography>
              </Box>
              <Box sx={styles.rewardItem}>
                <Box sx={styles.coinIcon}>🪙</Box>
                <Typography>5</Typography>
              </Box>
            </Box>
          </Box>

          <Box sx={styles.rewardBox}>
            <EmojiEventsIcon sx={{ color: '#C0C0C0', fontSize: '32px' }} />
            <Typography sx={styles.rewardTitle}>Top 10</Typography>
            <Box sx={styles.rewardItems}>
              <Box sx={styles.rewardItem}>
                <Box sx={styles.gemIcon}>💎</Box>
                <Typography>200</Typography>
              </Box>
              <Box sx={styles.rewardItem}>
                <Box sx={styles.coinIcon}>🪙</Box>
                <Typography>10</Typography>
              </Box>
            </Box>
          </Box>

          <Box sx={styles.rewardBox}>
            <EmojiEventsIcon sx={{ color: '#FFD700', fontSize: '32px' }} />
            <Typography sx={styles.rewardTitle}>Top 2</Typography>
            <Box sx={styles.rewardItems}>
              <Box sx={styles.rewardItem}>
                <Box sx={styles.gemIcon}>💎</Box>
                <Typography>200</Typography>
              </Box>
              <Box sx={styles.rewardItem}>
                <Box sx={styles.coinIcon}>🪙</Box>
                <Typography>10</Typography>
              </Box>
            </Box>
          </Box>
        </Box> */}

        {/* Top 3 Podium */}
        <Box sx={styles.podiumContainer}>
          {getPodiumOrder().map((user, index) => {
            const actualPosition = index === 0 ? 2 : index === 1 ? 1 : 3;
            return (
              <Box 
                key={user.id} 
                sx={{
                  ...styles.podiumPlayer,
                  order: actualPosition === 1 ? 2 : actualPosition === 2 ? 1 : 3
                }}
              >
                <EmojiEventsIcon sx={getCrownIcon(actualPosition)} />
                <Avatar 
                  src={user.img} 
                  sx={{ 
                    width: actualPosition === 1 ? 80 : 60, 
                    height: actualPosition === 1 ? 80 : 60,
                    border: '4px solid #fbbf24',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)'
                  }}
                />
                <Typography sx={styles.podiumName}>{user.name}</Typography>
                <Box sx={styles.podiumScore}>
                  <Box sx={styles.gemIconSmall}>💎</Box>
                  <Typography sx={styles.scoreText}>{user.score}</Typography>
                </Box>
                <Box sx={{
                  ...styles.podiumBase,
                  height: actualPosition === 1 ? '80px' : actualPosition === 2 ? '60px' : '50px'
                }}>
                  <Typography sx={styles.rankNumber}>{actualPosition}</Typography>
                </Box>
              </Box>
            );
          })}
        </Box>

        {/* Table Headers */}
        <Box sx={styles.tableHeader}>
          <Typography sx={styles.headerCol}>Pos.</Typography>
          <Typography sx={styles.headerCol}>Player</Typography>
          <Typography sx={styles.headerCol}>Gems Won</Typography>
        </Box>

        {/* Below Rankings */}
        <Box sx={styles.rankingsList}>
          {topUsers.map((user, index) => (
            <Box key={user.id} sx={styles.rankingRow}>
              <Box sx={styles.rankBadge}>
                <EmojiEventsIcon sx={styles.rankIcon} />
                <Typography sx={styles.rankText}>{index +1}</Typography>
              </Box>
              <Box sx={styles.playerInfo}>
                <Avatar src={user.img} sx={styles.playerAvatar} />
                <Typography sx={styles.playerName}>{user.name}</Typography>
              </Box>
              <Box sx={styles.playerScore}>
                <Box sx={styles.gemIconSmall}>💎</Box>
                <Typography sx={styles.scoreValue}>{user.score}</Typography>
              </Box>
            </Box>
          ))}
        </Box>

        {/* Timer */}
        <Box sx={styles.timer}>
          <Typography sx={styles.timerText}>Ends in {timeLeft}</Typography>
        </Box>
      </Paper>
    </Box>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px'
  },
  paper: {
    background: 'linear-gradient(180deg, #8b5cf6 0%, #6d28d9 100%)',
    borderRadius: '24px',
    padding: '24px',
    maxWidth: '500px',
    width: '100%',
    color: 'white',
    position: 'relative',
    border: '4px solid #fbbf24'
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '20px',
    position: 'relative',
    background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    padding: '16px',
    borderRadius: '16px',
    border: '3px solid #fbbf24'
  },
  trophyIcon: {
    color: '#fbbf24',
    fontSize: '36px',
    marginRight: '12px'
  },
  headerTitle: {
    fontWeight: 800,
    color: 'white',
    textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)'
  },
  closeButton: {
    position: 'absolute',
    right: '12px',
    top: '50%',
    transform: 'translateY(-50%)',
    width: '36px',
    height: '36px',
    background: '#ef4444',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    fontSize: '24px',
    fontWeight: 'bold',
    color: 'white',
    border: '2px solid white'
  },
  rewardsSection: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '12px',
    marginBottom: '24px'
  },
  rewardBox: {
    flex: 1,
    background: 'rgba(139, 92, 246, 0.6)',
    borderRadius: '12px',
    padding: '12px 8px',
    border: '2px solid rgba(251, 191, 36, 0.5)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  },
  rewardTitle: {
    fontWeight: 600,
    fontSize: '0.9rem',
    margin: '8px 0'
  },
  rewardItems: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  rewardItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px'
  },
  gemIcon: {
    fontSize: '18px'
  },
  coinIcon: {
    fontSize: '18px'
  },
  podiumContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-end',
    gap: '16px',
    margin: '32px 0',
    padding: '0 20px'
  },
  podiumPlayer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px'
  },
  podiumName: {
    fontSize: '0.85rem',
    fontWeight: 600,
    textAlign: 'center'
  },
  podiumScore: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    background: 'rgba(139, 92, 246, 0.6)',
    padding: '6px 12px',
    borderRadius: '12px',
    border: '2px solid rgba(251, 191, 36, 0.5)'
  },
  gemIconSmall: {
    fontSize: '16px'
  },
  scoreText: {
    fontWeight: 700,
    fontSize: '1.1rem'
  },
  podiumBase: {
    width: '80px',
    background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    borderRadius: '8px 8px 0 0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '3px solid #fbbf24',
    borderBottom: 'none',
    marginTop: '8px'
  },
  rankNumber: {
    fontSize: '2rem',
    fontWeight: 900,
    color: 'white',
    textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)'
  },
  tableHeader: {
    display: 'grid',
    gridTemplateColumns: '80px 1fr 120px',
    padding: '12px 16px',
    background: 'rgba(109, 40, 217, 0.6)',
    borderRadius: '8px',
    marginBottom: '8px'
  },
  headerCol: {
    fontWeight: 700,
    fontSize: '0.9rem'
  },
  rankingsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    marginBottom: '20px'
  },
  rankingRow: {
    display: 'grid',
    gridTemplateColumns: '80px 1fr 120px',
    padding: '12px 16px',
    background: 'rgba(139, 92, 246, 0.4)',
    borderRadius: '8px',
    alignItems: 'center',
    border: '2px solid rgba(251, 191, 36, 0.3)'
  },
  rankBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  rankIcon: {
    color: '#fbbf24',
    fontSize: '32px'
  },
  rankText: {
    fontWeight: 700,
    fontSize: '1.2rem'
  },
  playerInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  playerAvatar: {
    width: '40px',
    height: '40px',
    border: '2px solid #fbbf24'
  },
  playerName: {
    fontWeight: 600
  },
  playerScore: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: '8px'
  },
  scoreValue: {
    fontWeight: 700,
    fontSize: '1.2rem'
  },
  timer: {
    textAlign: 'center',
    padding: '12px',
    background: 'rgba(109, 40, 217, 0.6)',
    borderRadius: '8px',
    border: '2px solid rgba(251, 191, 36, 0.5)'
  },
  timerText: {
    fontWeight: 700,
    fontSize: '1.1rem'
  }
};

export default Leaderboard;