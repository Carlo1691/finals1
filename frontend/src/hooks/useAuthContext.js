import { useContext } from 'react';

import { AuthContext } from '../context/AuthContextInstance.js';

export const useAuthContext = () => useContext(AuthContext);

export default useAuthContext;

