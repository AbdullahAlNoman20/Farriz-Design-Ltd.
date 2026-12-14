// FILE: src/Components/constants/icons.js
// Original React Icons (react-icons package). Feather set is the base; a few garment icons from Game-Icons.
import * as Fi from 'react-icons/fi';
import { GiSewingMachine, GiYarn, GiRolledCloth, GiSewingNeedle, GiTShirt, GiTrousers } from 'react-icons/gi';

export const ICONS = { ...Fi, GiSewingMachine, GiYarn, GiRolledCloth, GiSewingNeedle, GiTShirt, GiTrousers };
export const resolveIcon = (name) => ICONS[name] || Fi.FiCircle;
