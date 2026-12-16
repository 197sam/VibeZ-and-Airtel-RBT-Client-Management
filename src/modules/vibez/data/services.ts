import africellLogo from "../assets/vibez/africell.png";
import airtelLogo from "../assets/vibez/airtel.png";
import moovLogo from "../assets/vibez/moov-africa.png";
import mtnCallerLogo from "../assets/vibez/mtn-caller-tunez.png";
import mtnZikLogo from "../assets/vibez/mtn-zik.png";
import safaricomLogo from "../assets/vibez/safaricom.png";

export interface MobileTuneService {
  id: string;
  name: string;
  country: string;
  logo: string;
  destinationUrl: string | null;
}

export const airtelPortalUrl = "/airtel/";

export const services: MobileTuneService[] = [
  {
    id: "africell-mytunes",
    name: "Africell MyTunes",
    country: "Sierra Leone",
    logo: africellLogo,
    destinationUrl: null,
  },
  {
    id: "airtel-ziki-na-biso",
    name: "Airtel Ziki Na Biso",
    country: "Congo-Brazzaville",
    logo: airtelLogo,
    destinationUrl: airtelPortalUrl,
  },
  {
    id: "airtel-ziki-na-biso-niger",
    name: "Airtel Ziki Na Biso",
    country: "Niger",
    logo: airtelLogo,
    destinationUrl: null,
  },
  {
    id: "moov-tones",
    name: "Moov Tones",
    country: "Niger",
    logo: moovLogo,
    destinationUrl: null,
  },
  {
    id: "mtn-caller-tunez",
    name: "MTN Caller Tunez",
    country: "Nigeria",
    logo: mtnCallerLogo,
    destinationUrl: null,
  },
  {
    id: "mtn-zik-ghana",
    name: "MTN Callertunez",
    country: "Ghana",
    logo: mtnCallerLogo,
    destinationUrl: null,
  },
  {
    id: "mtn-zik-rwanda",
    name: "MTN CallerTunez",
    country: "Rwanda",
    logo: mtnCallerLogo,
    destinationUrl: null,
  },
  {
    id: "mtn-zik-cameroon",
    name: "MTN Zik",
    country: "Cameroon",
    logo: mtnZikLogo,
    destinationUrl: null,
  },
  {
    id: "mtn-zik",
    name: "MTN Zik",
    country: "Congo-Brazzaville",
    logo: mtnZikLogo,
    destinationUrl: null,
  },
  {
    id: "safaricom-crbt",
    name: "Safaricom CRBT",
    country: "Ethiopia",
    logo: safaricomLogo,
    destinationUrl: null,
  },
];

export function findService(id: string): MobileTuneService | undefined {
  return services.find((service) => service.id === id);
}

export function getServiceHref(service: MobileTuneService): string {
  return service.destinationUrl ?? `/services/${service.id}`;
}