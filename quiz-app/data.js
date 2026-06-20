/* ===================== FLASHCARDS ===================== */
const FLASHCARDS = [
  // ---- History ----
  {deck:"Class 1", topic:"History", front:"Who invented the Telegraph, and in what year?", back:"Morse, 1837"},
  {deck:"Class 1", topic:"History", front:"Who invented the Telephone, and in what year?", back:"Alexander Graham Bell, 1876"},
  {deck:"Class 1", topic:"History", front:"Where and when did the first telephone exchange open?", back:"New Haven, Connecticut, USA — 1878"},
  {deck:"Class 1", topic:"History", front:"Who demonstrated FM (frequency modulation) and when?", back:"Edwin Armstrong, 1935"},
  {deck:"Class 1", topic:"History", front:"Name 3 properties of early optical communication systems.", back:"Slow data rate, poor integrity, high error rate"},
  {deck:"Class 1", topic:"History", front:"In the pre-industrial mapping of sender/receiver: what was the 'modulator', the 'detector', and the 'processor'?", back:"Modulator = hand of sender; Detector = eye of receiver; Processor = brain of receiver"},
  {deck:"Class 1", topic:"History", front:"Name 4 examples of pre-industrial line-of-sight communication.", back:"Smoke signals, torch signaling, flashing mirrors (heliograph), signal flares / semaphore flags"},

  // ---- Communication theory basics ----
  {deck:"Class 1", topic:"Comm Theory", front:"List the 5 basic elements of communication theory.", back:"Information source, Sender (transmitter), Channel, Receiver, Destination"},
  {deck:"Class 1", topic:"Comm Theory", front:"What does the Receiver do, relative to the Transmitter?", back:"Performs the inverse operation — reconstructs the message from the signal"},
  {deck:"Class 1", topic:"Comm Theory", front:"When is the communication process considered 'complete'?", back:"Once the receiver has understood the message of the sender"},

  // ---- Building blocks ----
  {deck:"Class 1", topic:"Building Blocks", front:"What does the Input Transducer do?", back:"Converts a non-electrical message (voice, picture, data) into an electrical waveform (baseband/message signal)"},
  {deck:"Class 1", topic:"Building Blocks", front:"What subsystems can make up a Transmitter?", back:"Pre-emphasizer, sampler, quantizer, coder, modulator"},
  {deck:"Class 1", topic:"Building Blocks", front:"What subsystems can make up a Receiver?", back:"Demodulator, decoder, filter, de-emphasizer"},
  {deck:"Class 1", topic:"Building Blocks", front:"Why does a transmitted waveform become distorted?", back:"Different frequency components suffer different amounts of attenuation and phase shift"},
  {deck:"Class 1", topic:"Building Blocks", front:"What is noise, and what are its two origin categories?", back:"Random, unpredictable signals; from causes external and internal to the system"},
  {deck:"Class 1", topic:"Building Blocks", front:"Name the signal at each stage: after the input transducer, after the transmitter, after the channel.", back:"Input signal → Transmitted signal → Received signal"},

  // ---- Signal analysis ----
  {deck:"Class 1", topic:"Signal Analysis", front:"Given f(t) and h(t), finding y(t) is called what?", back:"Signal processing"},
  {deck:"Class 1", topic:"Signal Analysis", front:"Given f(t) and y(t), finding h(t) is called what?", back:"System design"},
  {deck:"Class 1", topic:"Signal Analysis", front:"Given y(t) and h(t), finding f(t) is called what?", back:"Signal reconstruction"},

  // ---- Data comms basics ----
  {deck:"Class 1", topic:"Data Comms Basics", front:"List the 5 components of a data communications system.", back:"Message, Sender, Receiver, Transmission medium, Protocol"},
  {deck:"Class 1", topic:"Data Comms Basics", front:"List the 4 criteria for effective data communication.", back:"Delivery, Accuracy, Timeliness, Jitter"},
  {deck:"Class 1", topic:"Data Comms Basics", front:"Define 'Jitter'.", back:"Variation in packet arrival time — the uneven delay in delivery of audio/video packets"},
  {deck:"Class 1", topic:"Data Comms Basics", front:"Define 'Timeliness' in data communication.", back:"Data must be delivered in a timely manner — data delivered late is useless"},

  // ---- Data comm circuits ----
  {deck:"Class 1", topic:"Data Comm Circuits", front:"In a data communication circuit, what does the Transmitter do? Give an example.", back:"Transforms/encodes info into electromagnetic signals fit for the transmission system, e.g. a modem turning a digital bit stream into an analog signal"},
  {deck:"Class 1", topic:"Data Comm Circuits", front:"What are the two broad categories of transmission medium?", back:"Free-space radio (wireless) and physical facilities (metallic / optical fiber cable)"},
  {deck:"Class 1", topic:"Data Comm Circuits", front:"What do PTN and PDN stand for?", back:"Public Telephone Network and Public Data Network"},

  // ---- Antennas ----
  {deck:"Class 1", topic:"Antennas", front:"Give the definition of an antenna.", back:"An electrical conductor (or system of conductors) that radiates/collects electromagnetic energy into/from space; a transducer that interfaces a circuit and free space"},
  {deck:"Class 1", topic:"Antennas", front:"What kind of charges radiate EM waves?", back:"Only accelerated (or decelerated) charges — an AC current satisfies this"},
  {deck:"Class 1", topic:"Antennas", front:"Describe an Isotropic radiation pattern.", back:"Idealized — radiates equally in all directions; completely unfocused; theoretical reference only (can't be physically built)"},
  {deck:"Class 1", topic:"Antennas", front:"Describe an Omnidirectional radiation pattern. Give an example.", back:"Radiates power equally in all (horizontal) directions, e.g. a standard Wi-Fi router antenna"},
  {deck:"Class 1", topic:"Antennas", front:"Describe a Directional radiation pattern. Give an example.", back:"Focuses power in a specific direction for better range, e.g. a rooftop TV antenna"},
  {deck:"Class 1", topic:"Antennas", front:"Define antenna Beamwidth.", back:"The angle within which radiated power is at least half of that in the most preferred direction"},
  {deck:"Class 1", topic:"Antennas", front:"Define antenna Gain. What unit is it measured in?", back:"A measure of the antenna's ability to focus/concentrate radiated power in a particular direction vs. an isotropic reference; measured in dBi"},
  {deck:"Class 1", topic:"Antennas", front:"Does higher antenna gain mean more transmitted power?", back:"No — it means the available power is focused more narrowly, not that more power is produced"},
  {deck:"Class 1", topic:"Antennas", front:"Define antenna Polarization, and why it matters.", back:"The orientation of the electric field of the radiated wave; transmit & receive antennas need matching polarization for maximum signal strength"},
  {deck:"Class 1", topic:"Antennas", front:"What is the formula for wavelength in terms of frequency?", back:"λ = c / f, where c = speed of light (≈3×10⁸ m/s)"},
  {deck:"Class 1", topic:"Antennas", front:"Low frequency implies what about antenna size? High frequency?", back:"Low frequency → long wavelength → large antennas. High frequency → short wavelength → small antennas"},
  {deck:"Class 1", topic:"Antennas", front:"What is the formula for antenna gain in terms of effective area Aₑ and frequency f?", back:"G = 4π·Aₑ·f² / c²  (= 4π·Aₑ/λ²)"},
  {deck:"Class 1", topic:"Antennas", front:"Name the 6 categories of antenna types.", back:"Wire, Aperture, Reflector, Lens, Array, Microstrip"},
  {deck:"Class 1", topic:"Antennas", front:"Which antenna type is typically used for satellite tracking / radio astronomy (high gain)?", back:"Reflector antennas (parabolic reflector, corner reflector)"},
  {deck:"Class 1", topic:"Antennas", front:"Which antenna type is commonly built into mobile phones and missiles?", back:"Microstrip antennas"},

  // ---- Networks ----
  {deck:"Class 1", topic:"Networks", front:"What are the 4 key considerations of a data communications network?", back:"Performance, transmission rate, reliability, security"},
  {deck:"Class 1", topic:"Networks", front:"What does NIC stand for, and what does it do?", back:"Network Interface Card — prepares/sends/receives data and controls data flow between computer and network"},
  {deck:"Class 1", topic:"Networks", front:"Differentiate LOS from NOS.", back:"LOS (Local Operating System) lets a PC use its own local resources; NOS (Network Operating System) lets computers communicate over the network and provides login/auth/admin/file-sharing"},
  {deck:"Class 1", topic:"Networks", front:"Give 2 examples each of Servers and Clients in a network.", back:"Servers: file servers, print servers, mail servers. Clients: any computer requesting/using network resources"},

  // ---- Network models ----
  {deck:"Class 1", topic:"Network Models", front:"When is peer-to-peer the appropriate network model?", back:"Fewer than 10 users, security not a major issue, all users in the same general area"},
  {deck:"Class 1", topic:"Network Models", front:"List 2 advantages of a peer-to-peer network.", back:"No network administrator needed; inexpensive to set up & maintain (also: easiest to build, each PC can back up to others)"},
  {deck:"Class 1", topic:"Network Models", front:"In a dedicated client/server network, can the server also act as a client/workstation?", back:"No — designated servers function only as servers"},

  // ---- Topologies ----
  {deck:"Class 1", topic:"Topologies", front:"What is the single point of failure in a Star topology?", back:"The central hub/switch"},
  {deck:"Class 1", topic:"Topologies", front:"Why does cutting a Bus backbone cable break the whole network?", back:"All devices share one continuous cable; a cut breaks the single shared communication path"},
  {deck:"Class 1", topic:"Topologies", front:"Why is a single cable break so damaging in a Ring topology?", back:"Data flows in one direction only around the loop, so a single break disrupts the entire ring"},
  {deck:"Class 1", topic:"Topologies", front:"What is the main advantage of Mesh topology, and the main cost?", back:"Advantage: redundant paths (resilient, no single point of failure). Cost: requires the most cabling, complicated to implement"},
  {deck:"Class 1", topic:"Topologies", front:"What is a Hybrid topology?", back:"A combination of two or more traditional topologies, to combine their advantages"},
  {deck:"Class 1", topic:"Topologies", front:"Differentiate physical topology from logical topology.", back:"Physical = how the network is actually laid out (wiring); Logical = how data actually flows through the network"},

  // ---- Network classifications ----
  {deck:"Class 1", topic:"Network Classes", front:"Order PAN, LAN, CAN, MAN, WAN from smallest to largest scope.", back:"PAN < LAN < CAN < MAN < WAN"},
  {deck:"Class 1", topic:"Network Classes", front:"What does each acronym stand for: PAN, LAN, MAN, CAN, WAN?", back:"Personal/Local/Metropolitan/Campus/Wide Area Network"},

  // ---- Signals: analog/digital ----
  {deck:"Lecture 2", topic:"Signals Basics", front:"Differentiate analog data from digital data.", back:"Analog = continuous information; Digital = information with discrete states"},
  {deck:"Lecture 2", topic:"Signals Basics", front:"Differentiate an analog signal from a digital signal.", back:"Analog signal has infinitely many intensity levels over time; digital signal has a limited number of defined values"},
  {deck:"Lecture 2", topic:"Signals Basics", front:"In data communications, which type of signal is typically periodic, and which is typically nonperiodic?", back:"Periodic analog signals; nonperiodic digital signals"},
  {deck:"Lecture 2", topic:"Signals Basics", front:"What's the difference between a simple and a composite periodic analog signal?", back:"Simple = a single sine wave (can't decompose further); Composite = made of multiple sine waves"},
  {deck:"Lecture 2", topic:"Signals Basics", front:"What 3 parameters fully describe a sine wave?", back:"Peak amplitude, frequency, phase"},

  // ---- Sine wave params ----
  {deck:"Lecture 2", topic:"Sine Wave", front:"Define peak amplitude. What unit for electric signals?", back:"The absolute value of the signal's highest intensity, proportional to energy carried; measured in volts"},
  {deck:"Lecture 2", topic:"Sine Wave", front:"Define Period and Frequency, and how they relate.", back:"Period = time (s) for 1 cycle. Frequency = cycles per second (Hz). They are reciprocals: f=1/T, T=1/f"},
  {deck:"Lecture 2", topic:"Sine Wave", front:"What is the frequency of a signal that never changes? One that changes instantaneously?", back:"Never changes → frequency 0. Changes instantaneously → frequency infinite"},
  {deck:"Lecture 2", topic:"Sine Wave", front:"Define Phase (phase shift).", back:"The position of the waveform relative to time 0 — how far the wave is shifted along the time axis"},
  {deck:"Lecture 2", topic:"Sine Wave", front:"How many degrees is a full-period phase shift? Half a period? Quarter period?", back:"Full period = 360°. Half period = 180°. Quarter period = 90°"},
  {deck:"Lecture 2", topic:"Sine Wave", front:"A sine wave starts at zero amplitude at t=0 and is increasing. What's its phase?", back:"0°"},
  {deck:"Lecture 2", topic:"Sine Wave", front:"A sine wave starts at peak amplitude at t=0, decreasing. What's its phase?", back:"90°"},
  {deck:"Lecture 2", topic:"Sine Wave", front:"A sine wave starts at zero amplitude at t=0, decreasing. What's its phase?", back:"180°"},

  // ---- Wavelength / domains / bandwidth ----
  {deck:"Lecture 2", topic:"Wavelength", front:"Define wavelength, and what two things it depends on.", back:"The distance a simple signal travels in one period; depends on both frequency and the medium"},
  {deck:"Lecture 2", topic:"Domains", front:"What does a single sine wave look like in the frequency domain?", back:"A single spike at its frequency"},
  {deck:"Lecture 2", topic:"Domains", front:"Why is the frequency domain more useful for composite signals?", back:"It's more compact — each component sine wave is just one spike, vs. a messy overlapping waveform in time domain"},
  {deck:"Lecture 2", topic:"Bandwidth", front:"Define the bandwidth of a composite signal.", back:"The difference between the highest and lowest frequency components: B = f_h − f_l"},

  // ---- Digital signals / number systems ----
  {deck:"Lecture 2", topic:"Digital Signals", front:"If a digital signal has L levels, how many bits are needed per level?", back:"log₂(L) bits"},
  {deck:"Lecture 2", topic:"Number Systems", front:"Name the 4 number systems and their bases.", back:"Decimal (10), Binary (2), Octal (8), Hexadecimal (16)"},
  {deck:"Lecture 2", topic:"Number Systems", front:"How many bits make one hexadecimal digit? One octal digit?", back:"4 bits = 1 hex digit. 3 bits = 1 octal digit"},
  {deck:"Lecture 2", topic:"Number Systems", front:"What technique converts Decimal to Binary/Octal/Hex?", back:"Repeated division by 2/8/16, recording remainders; first remainder = LSB, last = MSB"},
  {deck:"Lecture 2", topic:"Number Systems", front:"How do you convert Octal to Hexadecimal directly?", back:"You can't directly — convert through binary as an intermediary"},
  {deck:"Lecture 2", topic:"Number Systems", front:"What does ASCII stand for?", back:"American Standard Code for Information Interchange"},

  // ---- Multimedia ----
  {deck:"Lecture 2", topic:"Multimedia", front:"List the 5 basic elements of multimedia.", back:"Text, Video, Audio, Animation, Images/Graphics"},
  {deck:"Lecture 2", topic:"Multimedia", front:"What are the 3 primary purposes of multimedia?", back:"Storing/transferring information; interactivity for self-paced user control; presenting information (workplace/education)"},
  {deck:"Lecture 2", topic:"Multimedia", front:"What is 'interactive multimedia'?", back:"When the end-user controls what and when elements are delivered"},
  {deck:"Lecture 2", topic:"Multimedia", front:"Differentiate Painting software from Drawing software. Give an example of each.", back:"Painting = bitmap images (e.g. Photoshop). Drawing = vector-based line art (e.g. CorelDraw, Illustrator)"},
  {deck:"Lecture 2", topic:"Multimedia", front:"List the 4 stages of a multimedia project in order.", back:"Planning and costing → Designing and producing → Testing → Delivering"},
  {deck:"Lecture 2", topic:"Multimedia", front:"What do Authoring Tools do?", back:"Provide an integrated environment binding together content & functions; used to design interactivity/UI and assemble all multimedia elements into a cohesive product"},
  {deck:"Lecture 2", topic:"Multimedia", front:"Name 3 disadvantages of using multimedia.", back:"Large files slow load times; software/OS/hardware incompatibility; costly & time-consuming to produce (also: limited memory, internet limitations, complex authoring config)"},
];

/* ===================== QUIZ QUESTIONS (MCQ) ===================== */
// Each: {deck, topic, q, options:[...4], a: index of correct option, why: explanation}
const QUIZ = [
  {deck:"Class 1", topic:"History", q:"Who invented the telegraph, and in what year?", options:["Bell, 1876","Morse, 1837","Armstrong, 1935","Edison, 1880"], a:1, why:"The telegraph was invented in 1837 by Morse."},
  {deck:"Class 1", topic:"History", q:"In what year did Alexander Graham Bell invent the telephone?", options:["1837","1876","1878","1935"], a:1, why:"Bell invented the telephone in 1876."},
  {deck:"Class 1", topic:"History", q:"Where did the world's first telephone exchange open in 1878?", options:["Boston, Massachusetts","London, England","New Haven, Connecticut","New York City"], a:2, why:"It opened in New Haven, Connecticut, USA."},
  {deck:"Class 1", topic:"History", q:"Who first demonstrated frequency modulation (FM)?", options:["Marconi","Morse","Bell","Edwin Armstrong"], a:3, why:"Edwin Armstrong demonstrated FM in 1935."},
  {deck:"Class 1", topic:"History", q:"Which of these was NOT a property of early optical communication systems?", options:["Slow data rate","High error rate","Poor integrity","High bandwidth"], a:3, why:"Early optical systems had slow data rate, poor integrity, and high error rate — not high bandwidth."},
  {deck:"Class 1", topic:"Comm Theory", q:"In communication theory, what role does the 'Channel' play?", options:["Produces the original message","A medium used to transmit the signal","Reconstructs the message","Operates on the message to produce a signal"], a:1, why:"The channel is the medium that carries the signal from transmitter to receiver."},
  {deck:"Class 1", topic:"Comm Theory", q:"What does the Receiver do, relative to the Transmitter?", options:["The same operation again","Nothing — it just stores the signal","The inverse operation of the transmitter","Amplifies the original message only"], a:2, why:"Receiver performs the inverse operation, reconstructing the message from the received signal."},
  {deck:"Class 1", topic:"Building Blocks", q:"Which block converts a non-electrical message into an electrical waveform?", options:["Transmitter","Channel","Input transducer","Output transducer"], a:2, why:"The input transducer converts non-electrical signals (voice, image) into electrical waveforms."},
  {deck:"Class 1", topic:"Building Blocks", q:"Distortion in a transmitted signal is mainly caused by:", options:["Different attenuation and phase shift across frequency components","The receiver being too far away","Random external noise only","The destination device malfunctioning"], a:0, why:"Distortion comes from different frequency components experiencing different attenuation and phase shift."},
  {deck:"Class 1", topic:"Building Blocks", q:"Which of these is a subsystem typically found in a Transmitter (not a Receiver)?", options:["Demodulator","De-emphasizer","Quantizer","Filter"], a:2, why:"Quantizer is a transmitter subsystem; demodulator, de-emphasizer, and filter belong to the receiver."},
  {deck:"Class 1", topic:"Data Comms Basics", q:"Which of these is NOT one of the 4 criteria for effective data communication?", options:["Delivery","Accuracy","Timeliness","Bandwidth"], a:3, why:"The 4 criteria are Delivery, Accuracy, Timeliness, and Jitter."},
  {deck:"Class 1", topic:"Data Comms Basics", q:"Jitter refers to:", options:["Total data lost in transmission","Variation in packet arrival time","The encryption method used","The number of users on a network"], a:1, why:"Jitter is the variation/unevenness in packet arrival time."},
  {deck:"Class 1", topic:"Data Comms Basics", q:"Which is one of the 5 components of a data communications system?", options:["Antenna","Protocol","Topology","Bandwidth"], a:1, why:"The 5 components are Message, Sender, Receiver, Transmission medium, Protocol."},
  {deck:"Class 1", topic:"Data Comm Circuits", q:"A modem converting a digital bit stream into an analog signal is acting as the:", options:["Receiver","Destination","Transmitter","Channel"], a:2, why:"This encoding action for transmission over the line is the transmitter's job."},
  {deck:"Class 1", topic:"Antennas", q:"Which radiation pattern is purely theoretical and cannot be physically built?", options:["Omnidirectional","Directional","Isotropic","Polarized"], a:2, why:"Isotropic is an idealized theoretical reference antenna only."},
  {deck:"Class 1", topic:"Antennas", q:"A standard Wi-Fi router antenna, which radiates equally in all horizontal directions, has which radiation pattern?", options:["Isotropic","Omnidirectional","Directional","Reflective"], a:1, why:"This is the classic omnidirectional example given in the slides."},
  {deck:"Class 1", topic:"Antennas", q:"Higher antenna gain means:", options:["The antenna produces more total power","The antenna focuses available power more narrowly","The antenna uses less voltage","The antenna has a longer physical length always"], a:1, why:"Gain reflects focusing of power, not an increase in total power produced."},
  {deck:"Class 1", topic:"Antennas", q:"Antenna gain relative to an isotropic source is expressed in what unit?", options:["Volts","Hertz","dBi","Watts"], a:2, why:"Gain relative to isotropic is expressed in dBi (decibels-isotropic)."},
  {deck:"Class 1", topic:"Antennas", q:"Two antennas, one vertically polarized and one horizontally polarized, are used to communicate. What happens?", options:["Signal strength is maximized","No effect at all","Significant signal loss due to polarization mismatch","The frequency automatically adjusts"], a:2, why:"Mismatched polarization causes a significant loss of signal strength."},
  {deck:"Class 1", topic:"Antennas", q:"Low-frequency signals require antennas that are:", options:["Smaller, because wavelength is short","Larger, because wavelength is long","The same size regardless of frequency","Always made of glass"], a:1, why:"Low frequency = long wavelength (λ=c/f), so the antenna must be physically larger."},
  {deck:"Class 1", topic:"Antennas", q:"Which antenna category includes the dipole, monopole, loop, and helix?", options:["Aperture","Wire","Lens","Microstrip"], a:1, why:"Wire antennas include dipole, monopole, loop, and helix types."},
  {deck:"Class 1", topic:"Antennas", q:"Parabolic reflector antennas are typically used for:", options:["Mobile phone internal antennas","Garage door openers","Satellite tracking and radio astronomy (high gain)","Bluetooth earbuds"], a:2, why:"Reflector antennas are high-gain antennas used in radio astronomy, microwave comms, satellite tracking."},
  {deck:"Class 1", topic:"Networks", q:"What does NOS stand for?", options:["Network Operating System","New Operating Standard","Node Output Service","Network Output Server"], a:0, why:"NOS = Network Operating System, enabling communication over the network."},
  {deck:"Class 1", topic:"Networks", q:"A Local Operating System (LOS) is best described as:", options:["Software allowing a PC to use its own local resources","A program only servers can run","A device for connecting hubs","A type of network topology"], a:0, why:"LOS lets a PC access local files, local printers, and local drives."},
  {deck:"Class 1", topic:"Network Models", q:"Peer-to-peer networking is most appropriate when:", options:["There are more than 100 users","Security is the top priority","There are fewer than 10 users and security isn't critical","A dedicated IT department is required"], a:2, why:"P2P fits small (<10 user), low-security-concern, same-area setups."},
  {deck:"Class 1", topic:"Network Models", q:"In a dedicated client/server network, the designated server:", options:["Also functions as a client workstation","Functions only as a server, not as a client","Is optional and can be removed anytime","Must be a peer-to-peer node"], a:1, why:"Dedicated servers function only as servers, never as clients/workstations."},
  {deck:"Class 1", topic:"Topologies", q:"In a Star topology, the single point of failure is:", options:["Any one workstation","The central hub or switch","The cable between two random nodes","There is no single point of failure"], a:1, why:"If the hub/switch fails, the entire star network goes down."},
  {deck:"Class 1", topic:"Topologies", q:"Why does one cable break disable an entire Ring network?", options:["Rings use too much bandwidth","Data flows in only one direction around the closed loop","Rings have no backbone cable","Rings always use wireless signals"], a:1, why:"Since data flows one way around the loop, a single break interrupts the entire path."},
  {deck:"Class 1", topic:"Topologies", q:"Which topology offers redundant paths between devices, at the cost of requiring the most cable?", options:["Bus","Star","Ring","Mesh"], a:3, why:"Mesh connects every device to every other device, giving redundancy but needing the most cabling."},
  {deck:"Class 1", topic:"Topologies", q:"A topology combining a star and a bus design to share their advantages is called:", options:["Hybrid","Composite","Dual-ring","Point-to-point"], a:0, why:"Hybrid topology combines two or more traditional topologies."},
  {deck:"Class 1", topic:"Topologies", q:"The difference between physical and logical topology is:", options:["They are always identical","Physical = actual wiring layout; Logical = how data actually flows","Logical refers to hardware, physical refers to software","There is no real difference"], a:1, why:"Physical topology is the wiring; logical topology is the data flow pattern, which can differ."},
  {deck:"Class 1", topic:"Network Classes", q:"Order from smallest to largest scope: which list is correct?", options:["WAN < MAN < CAN < LAN < PAN","PAN < LAN < CAN < MAN < WAN","LAN < PAN < WAN < CAN < MAN","CAN < PAN < LAN < WAN < MAN"], a:1, why:"Correct order, smallest to largest: PAN, LAN, CAN, MAN, WAN."},
  {deck:"Class 1", topic:"Networks", q:"Which of these is one of the 4 key considerations of a data communications network?", options:["Color","Reliability","Brand","Weight"], a:1, why:"Performance, transmission rate, reliability, and security are the 4 key considerations."},

  {deck:"Lecture 2", topic:"Signals Basics", q:"Digital data refers to information that:", options:["Is continuous","Has discrete states","Cannot be transmitted","Is always analog"], a:1, why:"Digital data has discrete (limited, defined) states, unlike continuous analog data."},
  {deck:"Lecture 2", topic:"Signals Basics", q:"In data communications, which combination is most typical?", options:["Periodic digital + nonperiodic analog","Periodic analog + nonperiodic digital","Both always periodic","Both always nonperiodic"], a:1, why:"We commonly use periodic analog signals and nonperiodic digital signals."},
  {deck:"Lecture 2", topic:"Signals Basics", q:"A composite periodic analog signal is:", options:["A single sine wave only","Always nonperiodic","Composed of multiple sine waves","Only found in digital systems"], a:2, why:"A composite signal is made up of multiple sine waves added together."},
  {deck:"Lecture 2", topic:"Sine Wave", q:"Which 3 parameters fully describe a sine wave?", options:["Amplitude, frequency, phase","Amplitude, bandwidth, voltage","Frequency, wavelength, gain","Phase, bandwidth, period only"], a:0, why:"A sine wave is fully described by peak amplitude, frequency, and phase."},
  {deck:"Lecture 2", topic:"Sine Wave", q:"If a signal never changes, its frequency is:", options:["Infinite","Negative","Zero","Undefined"], a:2, why:"A signal that doesn't change at all has zero frequency."},
  {deck:"Lecture 2", topic:"Sine Wave", q:"A sine wave with phase 90° at t=0 is:", options:["At zero amplitude, increasing","At peak amplitude, decreasing","At zero amplitude, decreasing","At minimum amplitude, increasing"], a:1, why:"A 90° phase wave starts at peak amplitude and is decreasing at t=0."},
  {deck:"Lecture 2", topic:"Sine Wave", q:"A phase shift of 180° corresponds to a shift of:", options:["A full period","One quarter of a period","One half of a period","Two full periods"], a:2, why:"180° = half of the 360° full-period rotation."},
  {deck:"Lecture 2", topic:"Wavelength", q:"Wavelength depends on:", options:["Only the frequency","Only the medium","Both frequency and the medium","Neither — it's a fixed constant"], a:2, why:"Wavelength depends on both the signal's frequency and the propagation medium."},
  {deck:"Lecture 2", topic:"Domains", q:"A single sine wave, plotted in the frequency domain, appears as:", options:["A smooth continuous curve","A single spike","Multiple spikes","A flat horizontal line"], a:1, why:"One sine wave = one frequency = one spike in the frequency domain."},
  {deck:"Lecture 2", topic:"Bandwidth", q:"The bandwidth of a composite signal is:", options:["The sum of all its frequencies","The highest frequency only","The difference between highest and lowest frequency components","The number of sine waves it contains"], a:2, why:"Bandwidth B = f_h − f_l, the difference between the highest and lowest frequency components."},
  {deck:"Lecture 2", topic:"Digital Signals", q:"If a digital signal has 8 levels, how many bits are needed per level?", options:["2","3","4","8"], a:1, why:"log2(8) = 3 bits per level."},
  {deck:"Lecture 2", topic:"Number Systems", q:"How many bits make exactly one hexadecimal digit?", options:["2","3","4","8"], a:2, why:"4 bits map exactly to 1 hex digit (2^4 = 16 values)."},
  {deck:"Lecture 2", topic:"Number Systems", q:"How many bits make exactly one octal digit?", options:["2","3","4","5"], a:1, why:"3 bits map exactly to 1 octal digit (2^3 = 8 values)."},
  {deck:"Lecture 2", topic:"Number Systems", q:"To convert decimal to binary, the standard technique is:", options:["Multiply repeatedly by 2","Divide repeatedly by 2, recording remainders","Add the digits together","Convert to octal first, always"], a:1, why:"Repeated division by 2, with remainders read bottom-to-top, gives the binary equivalent."},
  {deck:"Lecture 2", topic:"Number Systems", q:"To convert octal directly to hexadecimal, you should:", options:["Use a direct multiplication formula","It's impossible","Convert through binary as an intermediary","Convert through decimal only, never binary"], a:2, why:"There's no direct shortcut; convert Octal→Binary→Hexadecimal."},
  {deck:"Lecture 2", topic:"Number Systems", q:"What does ASCII stand for?", options:["Automated System for Computer Information Interchange","American Standard Code for Information Interchange","Applied Standard Code for International Information","American System for Computing Interface Information"], a:1, why:"ASCII = American Standard Code for Information Interchange."},
  {deck:"Lecture 2", topic:"Multimedia", q:"Which of these is NOT one of the 5 basic elements of multimedia?", options:["Text","Audio","Bandwidth","Animation"], a:2, why:"The 5 elements are Text, Video, Audio, Animation, Images/Graphics — bandwidth is a signal concept, not a multimedia element."},
  {deck:"Lecture 2", topic:"Multimedia", q:"Painting software (e.g. Photoshop) produces:", options:["Vector graphics","Bitmap images","3D models only","Audio waveforms"], a:1, why:"Painting software is dedicated to producing crafted bitmap images."},
  {deck:"Lecture 2", topic:"Multimedia", q:"Drawing software (e.g. CorelDraw, Illustrator) produces:", options:["Bitmap images only","Vector-based line art","Only animation files","Only sound files"], a:1, why:"Drawing software is dedicated to vector-based line art, easily printed at high resolution."},
  {deck:"Lecture 2", topic:"Multimedia", q:"What is the correct order of the 4 stages of a multimedia project?", options:["Testing, Planning, Designing, Delivering","Planning and costing, Designing and producing, Testing, Delivering","Delivering, Designing, Planning, Testing","Designing, Testing, Planning, Delivering"], a:1, why:"The stages flow: Planning and costing → Designing and producing → Testing → Delivering."},
  {deck:"Lecture 2", topic:"Multimedia", q:"'Interactive multimedia' specifically means:", options:["Multimedia that uses only text and audio","Multimedia that an end-user controls (what/when elements play)","Multimedia stored only on DVDs","Multimedia with no video component"], a:1, why:"Interactive multimedia is defined by end-user control over delivery of elements."},
  {deck:"Lecture 2", topic:"Multimedia", q:"Which is a disadvantage of using multimedia?", options:["Improved retention","Multi-sensorial engagement","Large files slow load/presentation time","Increased interactivity"], a:2, why:"Large video/audio files slow down loading — a key disadvantage; the others are benefits."},
];
