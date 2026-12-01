import type { TailoredId } from '@/lib/disciplines';
import type { DemoTranslations } from '../demo-localization';
import maxillofacialSurgery from './maxillofacial-surgery.json';
import dermatology from './dermatology.json';
import anaesthesia from './anaesthesia.json';
import podiatry from './podiatry.json';
import urology from './urology.json';
import dietetics from './dietetics.json';
import cardiology from './cardiology.json';
import neurology from './neurology.json';
import pneumology from './pneumology.json';
import painClinic from './pain-clinic.json';
import rheumatology from './rheumatology.json';
import sportsMedicine from './sports-medicine.json';
import physiotherapy from './physiotherapy.json';
import gastroenterology from './gastroenterology.json';
import generalSurgery from './general-surgery.json';

export const DEMO_TRANSLATIONS: Partial<Record<TailoredId, DemoTranslations>> = {
  maxillofacialSurgery,
  dermatology,
  anaesthesia,
  podiatry,
  urology,
  dietetics,
  cardiology,
  neurology,
  pneumology,
  painClinic,
  rheumatology,
  sportsMedicine,
  physiotherapy,
  gastroenterology,
  generalSurgery,
};
