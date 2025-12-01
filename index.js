/**
 * @format
 */

import { AppRegistry } from 'react-native';
//import App from './App';
import Tablero from './Componentes/Tablero'
import Inicio from '../RN/Componentes/Inicio'
import { name as appName }from './app.json';


AppRegistry.registerComponent(appName, () => Tablero);
