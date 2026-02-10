
import microsoftoffice from '../assets/svg/skills/microsoftoffice.svg'
import autocad from '../assets/svg/skills/autocad-icon.svg'
import googleSketchup from '../assets/svg/skills/sketchup-icon.svg'
 import escapeRenderer from '../assets/svg/skills/enscape.svg'
 import lumion from '../assets/svg/skills/Lumion.svg'
 import twinMotion from '../assets/svg/skills/twinMotion.svg'
 import adobePhotoshop from '../assets/svg/skills/adobe-photoshop-icon.svg'
 import aiImage from '../assets/svg/skills/ai-svgrepo-com.svg'



export const skillsImage = (skill) => {
    const skillID = skill.toLowerCase();
    switch (skillID) {
        case 'autocad':
            return autocad;
        case 'google sketchup':
            return googleSketchup;
        case 'enscape renderer':
            return escapeRenderer;
        case 'lumion':
            return lumion;
        case 'twin motion':
            return twinMotion;
        case 'adobe photoshop':
            return adobePhotoshop;
        case 'microsoft office':
            return microsoftoffice; 
        case 'artificial intelligence':
             return aiImage; 

        default:
            break;
    }
}
