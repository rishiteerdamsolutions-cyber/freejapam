import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const en = {
  powers: {
    dismissInfo: 'Dismiss',
    longPressToUse: 'Long-press to use',
    namaskaram: 'Namaskaram',
    freeSwap: 'Free swap',
    bomb: 'Bomb',
    'desc.deityOffering': 'Offering power for this deity',
  },
  menu: {
    powersPreviewInteraction: 'Tap powers to preview',
  },
  game: {
    guestPowersTileHint: 'Earn powers by matching 4 or 5 gems',
    powersDisarm: 'Tap again to cancel',
    powersArm: 'Tap a gem to use',
    powersStripRegion: 'Powers',
    powersInteractionHint: 'Scroll for more powers',
    powersScrollEmpty: 'Match 4+ to earn powers',
    jai: 'Jai! Target reached',
    tryAgain: 'Try again',
    outOfMoves: 'Out of moves',
    menu: 'Choose deity',
    restart: 'Play again',
    refreshBoard: 'Refresh board',
    deadBoardAutoNoticeTitle: 'Refreshing board…',
    deadBoardAutoNoticeSubtitle: 'No valid moves left',
  },
};

void i18n.use(initReactI18next).init({
  resources: { en: { translation: en } },
  lng: 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

export default i18n;
