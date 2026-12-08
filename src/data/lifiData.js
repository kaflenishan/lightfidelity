export const FRAMES = Array.from({ length: 60 }, (_, i) => {
  const num = String(i + 1).padStart(3, '0');
  return `/frames/ezgif-frame-${num}.jpg`;
});

export const SCROLL_STAGES = [
  {
    range: [0, 11],
    eyebrow: 'Exhibition Model',
    title: 'Data Carried on a Beam of Light',
    subtitle:
      'Scroll down to disassemble our working Li-Fi optical audio transmitter and receiver.',
  },
  {
    range: [12, 29],
    eyebrow: 'Exploded Architecture',
    title: 'Two Units. Zero Radio Waves.',
    subtitle:
      'Bluetooth audio is modulated into high-frequency light pulses on the left and decoded by a solar-photodiode receiver on the right.',
  },
  {
    range: [30, 47],
    eyebrow: '14 Precision Components',
    title: 'Every Part in the Optical Chain',
    subtitle:
      'From the Li-ion battery and collimating LED lens to the acoustic baffle, amplifier PCB, and dual speakers.',
  },
  {
    range: [48, 59],
    eyebrow: 'Ready for Signal Lock',
    title: 'Line-of-Sight Optical Audio',
    subtitle:
      'Instantaneous, interference-free transmission that stops at solid walls for physical-layer security.',
  },
];

export const TRANSMITTER_PARTS = [
  {
    id: 'battery',
    name: 'Battery',
    role: 'Portable DC Power Source',
    detail:
      'Rechargeable 18650 Li-ion cell mounted on the top carrier, supplying regulated power to the Bluetooth receiver, modulation PCB, and high-brightness LED.',
  },
  {
    id: 'top-lid',
    name: 'Top Lid',
    role: 'Serviceable Housing Cover',
    detail:
      'Precision-fitted upper plate that secures the internal wireless module while allowing quick battery access during exhibition demonstrations.',
  },
  {
    id: 'bluetooth',
    name: 'Bluetooth Module',
    role: 'Wireless Audio Input Stage',
    detail:
      'Pairs with any phone or laptop to receive standard audio streams, feeding analog audio into the transmitter modulation circuit.',
  },
  {
    id: 'main-pcb',
    name: 'Main PCB',
    role: 'Optical Signal Modulator',
    detail:
      'Converts the incoming audio waveform into rapid intensity variations (amplitude/pulse modulation) that drive the LED faster than the human eye can detect.',
  },
  {
    id: 'led-lens',
    name: 'LED + Lens',
    role: 'Collimated Optical Emitter',
    detail:
      'High-speed LED paired with a focusing lens that shapes the modulated light into a tight, directional beam aimed at the receiver.',
  },
  {
    id: 'tx-enclosure',
    name: 'Transmitter Enclosure',
    role: '3D-Printed Chassis',
    detail:
      'Compact matte-white housing protecting the modulation electronics while exposing the optical lens port and charging/power switch.',
  },
];

export const RECEIVER_PARTS = [
  {
    id: 'solar-panel',
    name: 'Solar Panel',
    role: 'Photovoltaic Signal Harvester',
    detail:
      'Acts as a wide-area optical detector—rapidly fluctuating light intensity induces matching micro-voltages across the solar cells.',
  },
  {
    id: 'light-sensor',
    name: 'Light Sensor',
    role: 'Optical Alignment & Aperture',
    detail:
      'Precision sensor frame positioned behind the front window to capture incoming modulated photons and reject stray off-axis glare.',
  },
  {
    id: 'amp-pcb',
    name: 'Amp PCB',
    role: 'Demodulation & Audio Amplifier',
    detail:
      'Filters out steady ambient room light, extracts the AC audio signal from the photodiode/solar input, and amplifies it to speaker level.',
  },
  {
    id: 'control-bd',
    name: 'Control Board',
    role: 'Gain & Volume Control',
    detail:
      'Provides tactile user control over output volume and receiver power state during live line-of-sight demonstrations.',
  },
  {
    id: 'baffle',
    name: 'Acoustic Baffle',
    role: 'Speaker Mounting Plate',
    detail:
      'Rigid front baffle separating front and rear sound waves to prevent phase cancellation and deliver clear vocal and musical playback.',
  },
  {
    id: 'speakers',
    name: 'Dual Speakers',
    role: 'Acoustic Output Transducers',
    detail:
      'Stereo driver pair converting the amplified electrical signal back into crisp, real-time sound waves.',
  },
  {
    id: 'rear-panel',
    name: 'Rear Panel',
    role: 'Sealed Back Plate',
    detail:
      'Closes the acoustic chamber of the receiver enclosure for clean resonance and neat internal wire routing.',
  },
  {
    id: 'rx-enclosure',
    name: 'Receiver Enclosure',
    role: 'Acoustic & Optical Body',
    detail:
      'Unified white cabinet housing the solar aperture, amplifier stage, and dual speaker drivers.',
  },
];

export const APPLICATIONS = [
  {
    id: 'healthcare',
    tag: 'Healthcare',
    title: 'Hospitals & MRI Suites',
    description:
      'Operating rooms and MRI scanners cannot tolerate radio-frequency (RF) interference. Li-Fi delivers high-speed telemetry and patient data through overhead surgical lighting with zero electromagnetic noise.',
    metric: '0% RF Interference',
  },
  {
    id: 'aviation',
    tag: 'Aviation',
    title: 'Aircraft Cabins',
    description:
      'Replaces heavy copper seat-back wiring with overhead reading-light Li-Fi links, cutting aircraft weight while keeping avionics completely isolated from passenger wireless traffic.',
    metric: 'Up to 70% Less Cabin Cabling',
  },
  {
    id: 'security',
    tag: 'Defense & Finance',
    title: 'Physical-Layer Security',
    description:
      'Unlike Wi-Fi, light cannot pass through opaque walls. Data stays physically confined inside the room—blocking external eavesdropping or drive-by interception.',
    metric: 'Room-Confined Signal',
  },
  {
    id: 'underwater',
    tag: 'Extreme Environments',
    title: 'Underwater & Mining',
    description:
      'Radio waves attenuate within centimeters underwater and pose spark risks in mines. Blue-green optical wavelengths travel dozens of meters between divers, ROVs, and sensors.',
    metric: 'RF-Free Subsea Links',
  },
  {
    id: 'smart-city',
    tag: 'Smart Mobility',
    title: 'Streetlights & V2V',
    description:
      'LED headlights, traffic signals, and streetlamps can double as high-speed optical beacons—transmitting collision alerts and local navigation data directly to vehicles.',
    metric: 'Dual Illumination + Data',
  },
  {
    id: 'dense-venues',
    tag: 'Exhibitions & Classrooms',
    title: 'Congestion-Free Density',
    description:
      'Every ceiling LED becomes its own private micro-cell. Hundreds of visitors in an exhibition hall or lecture theater get dedicated bandwidth without channel crowding.',
    metric: '10,000× RF Spectrum',
  },
];

export const COMPARISON_ROWS = [
  {
    feature: 'Carrier Medium',
    lifi: 'Visible, UV & Infrared Light (400–800 THz)',
    wifi: 'Radio Frequency Waves (2.4 / 5 / 6 GHz)',
  },
  {
    feature: 'Available Spectrum',
    lifi: '~10,000× wider than entire RF spectrum',
    wifi: 'Crowded, regulated & shared channels',
  },
  {
    feature: 'Wall Penetration & Security',
    lifi: 'Blocked by walls — physically confined to the room',
    wifi: 'Passes through walls — vulnerable outside building',
  },
  {
    feature: 'Electromagnetic Interference',
    lifi: 'None — safe for hospitals, labs & aircraft',
    wifi: 'Can interfere with sensitive medical & flight gear',
  },
  {
    feature: 'Infrastructure',
    lifi: 'Uses existing LED lighting fixtures',
    wifi: 'Requires dedicated RF routers & access points',
  },
  {
    feature: 'Primary Constraint',
    lifi: 'Requires line-of-sight or reflected light path',
    wifi: 'Works through walls, but degrades with interference',
  },
];
