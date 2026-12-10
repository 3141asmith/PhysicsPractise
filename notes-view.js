const NotesView=(()=>{
  const diagrams={
    '0:2':{kind:'graph',title:'A best-fit line, not dot-to-dot',caption:'Vertical bars show measurement uncertainty. Use widely separated points on the best-fit line to calculate its gradient.',axisX:'Independent variable / s',axisY:'Measured quantity / m'},
    '1:2':{kind:'levels',title:'An interactive emission transition',caption:'Set the energy difference between E2 and E1. The electron drops to the lower level and emits a photon whose energy and frequency are shown.',interactive:'levels'},
    '1:0':{kind:'particles',title:'Nucleons and particle bookkeeping',caption:'Protons and neutrons are made from up and down quarks. Track charge, baryon number and lepton number through each interaction.'},
    '1:1':{kind:'beta',title:'Beta-minus decay exchange diagram',caption:'A down quark changes to an up quark through the weak interaction. Drag the particles to see how momentum is shared after the decay.',interactive:'beta'},
    '1:3':{kind:'levels',title:'Photoelectric and level energies',caption:'A photon transfer must match an atomic level difference or provide enough energy to exceed the work function.'},
    '2:0':{kind:'wave',title:'One wavelength',caption:'A snapshot of displacement against distance. Wavelength is the distance between adjacent points in phase; amplitude is the maximum displacement from equilibrium.'},
    '2:1':{kind:'wave',title:'Superposition and stationary waves',caption:'The opposing waves add point by point. Their nodes remain stationary while displacement between nodes varies with time.'},
    '2:2':{kind:'optics',title:'Refraction and total internal reflection',caption:'Rays bend towards the normal when entering a higher refractive-index medium and may reflect completely above the critical angle.'},
    '2:3':{kind:'wave',title:'Fringe and string standing-wave geometry',caption:'Fringe spacing and node spacing are intervals between repeat positions, not the total pattern width divided by the number of bright regions.'},
    '3:0':{kind:'motion',title:'Vectors and motion diagrams',caption:'Resolve forces into components and use signed velocity or displacement consistently. The vector triangle represents the resultant, not three separate motions.'},
    '3:1':{kind:'graph',title:'Momentum, impulse and material stress-strain',caption:'The area under force-time gives impulse; the initial gradient of stress-strain gives Young modulus.',axisX:'Time or strain',axisY:'Force or stress'},
    '3:2':{kind:'motion',title:'Forces and deformation',caption:'The diagram separates the applied force, restoring tendency and motion. Equilibrium requires zero resultant force and moment.'},
    '3:3':{kind:'graph',title:'Equilibrium and experimental uncertainty',caption:'Both force and moment must sum to zero. Repeat and uncertainty bars show whether an experimental result is consistent with equilibrium.',axisX:'Distance from pivot / m',axisY:'Moment / N m'},
    '4:0':{kind:'circuit',title:'Circuit quantities and current direction',caption:'Conventional current flows around the complete circuit. Potential difference, resistance and power describe different parts of the same energy transfer.'},
    '4:1':{kind:'circuit',title:'Series and parallel current paths',caption:'Series components share one current; parallel branches divide the current. The junction and loop rules conserve charge and energy.'},
    '4:2':{kind:'graph',title:'Terminal voltage against current',caption:'The vertical intercept is emf and the negative gradient is internal resistance.',axisX:'Current / A',axisY:'Terminal voltage / V'},
    '4:3':{kind:'circuit',title:'An instrumented circuit',caption:'Place the ammeter in series and the voltmeter across the component. The meters should disturb the circuit as little as possible.'},
    '5:0':{kind:'shm',title:'Simple harmonic motion',caption:'Displacement and acceleration are in opposite phase. Speed is greatest at equilibrium and acceleration is greatest at the extremes.'},
    '5:1':{kind:'thermal',title:'Gas particles and pressure',caption:'Random molecular collisions transfer momentum to the walls. Mean kinetic energy is linked to temperature on the absolute scale.'},
    '5:2':{kind:'thermal',title:'Internal energy and ideal gases',caption:'State changes may change internal energy without changing temperature. Kelvin temperature is required in the ideal-gas equations.'},
    '5:3':{kind:'shm',title:'Thermal and oscillatory models',caption:'Damping removes mechanical energy. Resonance is strongest when the driving frequency is near the natural frequency.'},
    '6:0':{kind:'field',title:'Gravitational and electric fields',caption:'Field arrows show force direction on a test mass or positive test charge. Equipotentials join positions of equal potential.',interactive:'field'},
    '6:1':{kind:'decay',title:'Capacitor charging and discharging',caption:'Adjust resistance and capacitance to change the time constant. The moving point shows the capacitor voltage as it charges or discharges.',interactive:'capacitor'},
    '6:2':{kind:'field',title:'Magnetic flux and induction',caption:'Magnetic force is perpendicular to velocity or current. Changing flux linkage induces an emf according to Faraday and Lenz laws.'},
    '6:3':{kind:'field',title:'Orbit and transformer field geometry',caption:'Orbital motion needs an inward resultant force. A transformer needs changing flux to induce secondary emf.'},
    '7:0':{kind:'decay',title:'Radioactive decay over time',caption:'The curve is exponential and the half-life is the time for remaining nuclei or activity to halve.',axisX:'Time / half-lives',axisY:'Activity / initial activity'},
    '7:1':{kind:'particles',title:'Nuclear size and radiation range',caption:'Alpha, beta and gamma radiation have different penetration and ionisation. Nuclear radius grows approximately with the cube root of nucleon number.'},
    '7:2':{kind:'graph',title:'Binding energy per nucleon',caption:'Fusion below the peak and fission above it can move nuclei towards the peak of binding energy per nucleon.',axisX:'Nucleon number',axisY:'Binding energy per nucleon / MeV'},
    '7:3':{kind:'decay',title:'Inverse-square gamma measurements',caption:'Subtract background and measure distance to the detector sensitive region. Count uncertainty grows as the net count approaches background.'},
    '8:0':{kind:'optics',title:'Telescope resolution and magnification',caption:'A large aperture collects more light and reduces the diffraction-limited angular resolution. Magnification does not reveal detail lost by diffraction.'},
    '8:1':{kind:'graph',title:'Black-body spectrum and luminosity',caption:'Peak wavelength moves to shorter wavelengths as temperature rises. Luminosity depends on both area and temperature.',axisX:'Wavelength / µm',axisY:'Spectral intensity'},
    '8:2':{kind:'astro',title:'Parallax and astronomical distances',caption:'The apparent shift decreases as distance increases. Use a fixed baseline and half the maximum angular shift for stellar parallax.'},
    '8:3':{kind:'graph',title:'Hubble expansion and redshift',caption:'For small recession speeds, fractional wavelength shift is approximately recessional speed divided by the speed of light.',axisX:'Distance / Mpc',axisY:'Recession speed / km s−1'},
    '9:0':{kind:'optics',title:'Lens power and corrected vision',caption:'Converging lenses correct long sight and diverging lenses correct short sight. The object and image rays meet only after accounting for the correction.'},
    '9:1':{kind:'wave',title:'Ultrasound echo depth',caption:'The echo time includes the journey from probe to reflector and back. The recorded depth is half the distance travelled by sound.'},
    '9:2':{kind:'optics',title:'X-ray attenuation and imaging',caption:'A collimated beam loses intensity exponentially through material. Collimation and reconstruction determine the available image slice.'},
    '9:3':{kind:'decay',title:'Tracer effective half-life',caption:'Physical decay and biological removal reduce tracer activity. The effective half-life combines both rates.'},
    '10:0':{kind:'shm',title:'Rotational motion and torque',caption:'Torque produces angular acceleration about the chosen axis. Moment of inertia describes how the mass distribution resists that change.'},
    '10:1':{kind:'graph',title:'Pressure-volume energy and angular momentum',caption:'Work is the area under a pressure-volume curve. Angular momentum stays constant when external torque is negligible.',axisX:'Volume or time',axisY:'Pressure or angular momentum'},
    '10:2':{kind:'thermal',title:'Thermodynamic energy transfer',caption:'Heat transfer, work and change in internal energy are linked by the sign convention. An isotherm and adiabatic path are not interchangeable.'},
    '10:3':{kind:'thermal',title:'Heat engine and reversed heat engine',caption:'A complete cycle includes heat input, work output and heat rejection. Clockwise and anticlockwise cycles describe opposite energy roles.'},
    '11:0':{kind:'particles',title:'Electron deflection and charge',caption:'Electric and magnetic fields can apply force to a moving charge. Crossed fields allow speed selection and repeated charge measurements reveal quanta.'},
    '11:1':{kind:'wave',title:'Wave-particle evidence',caption:'Electron diffraction reveals wavelength behaviour; acceleration and magnetic deflection give momentum and support particle-like energy transfer.'},
    '11:2':{kind:'particles',title:'Relativity and inertial frames',caption:'Proper time and proper length are measured in the relevant rest frame. Lorentz factors become significant only at high fraction of light speed.'},
    '11:3':{kind:'graph',title:'Kinetic energy and speed approaches',caption:'Relativistic kinetic energy rises increasingly steeply as speed approaches light speed.',axisX:'Speed / fraction of c',axisY:'Relativistic kinetic energy / J'},
    '12:0':{kind:'circuit',title:'Logic and digital states',caption:'Logic gates produce an output from the present input states. Noise margins keep intermediate voltages out of valid logic levels.'},
    '12:1':{kind:'circuit',title:'Operational amplifier feedback',caption:'Negative feedback makes the output oppose input changes. With linear operation, the inverting input follows the non-inverting input approximately.'},
    '12:2':{kind:'graph',title:'Comparator and bandwidth limits',caption:'A comparator switches at its threshold. Gain-bandwidth trade-off means a high gain amplifier has less usable bandwidth.',axisX:'Frequency / Hz',axisY:'Voltage gain'},
    '12:3':{kind:'circuit',title:'Digital conversion and communication',caption:'An ADC samples and quantises voltage; a DAC reconstructs it. Timing and bit depth determine resolution and update quality.'},
    '13:0':{kind:'graph',title:'Planning variables and uncertainties',caption:'A clear independent-dependent-control table prevents a range of instruments or conditions from becoming uncontrolled variables.',axisX:'Independent variable / unit',axisY:'Dependent variable / unit'},
    '13:1':{kind:'graph',title:'Data table and uncertainty interval',caption:'Plot raw repeated values and an uncertainty interval. The best-fit line should be fitted to data, not forced through every point.',axisX:'Repeat or variable index',axisY:'Measured quantity / unit'},
    '13:2':{kind:'graph',title:'Linearising an exponential or power model',caption:'The gradient and intercept of the transformed axes reveal model constants and an offset.',axisX:'Time or log input',axisY:'Log measured quantity or voltage'},
    '13:3':{kind:'graph',title:'Required-practical result comparison',caption:'Compare the measured gradient or intercept with its uncertainty against the predicted physical quantity.',axisX:'Independent variable / unit',axisY:'Dependent variable / unit'}
  };
  const visualRules=[
    [/gravitational|electric field|magnetic field|induction|circular orbit|satellite/, 'field','A mass follows a gravitational field line','Click or drag the smaller test mass anywhere in the field. The arrows point towards the central mass.'],
    [/capacitor|decay|activity|radioactive|tracer/, 'decay','A changing quantity over time','The curve shows exponential change; the moving marker makes the time dependence visible.'],
    [/wave|interference|stationary|diffraction|string harmonic|ultrasound|sound/, 'wave','A travelling wave','The oscillation moves across the medium while neighbouring points remain coupled.'],
    [/refraction|telescope|optical|lens|x-ray|imaging|light|photon/, 'optics','Rays reveal the geometry','The animated rays make the path, focus or spreading angle easier to follow.'],
    [/force|motion|momentum|energy|equilibrium|material|free fall|projectile/, 'motion','Forces change motion','The marker moves under a changing velocity while the vectors show the local direction.'],
    [/charge|resistance|circuit|network|divider|source|logic|amplifier|sampling|conversion|semiconductor/, 'circuit','Charge moving through a circuit','The moving charge highlights the closed path and the points where electrical energy is transferred.'],
    [/simple harmonic|oscillation|rotation|angular|engine/, 'shm','An oscillator in motion','The position, velocity and restoring tendency change continuously through a cycle.'],
    [/thermal|gas|thermodynamic|heat|reactor/, 'thermal','Particles and energy','The particles move randomly; temperature is linked to their mean kinetic energy.'],
    [/star|stellar|telescope|expansion|distance|spectrum/, 'astro','Reading a signal from space','The visual links an observed signal to the physical model behind it.'],
    [/particle|conservation|nuclear|relativity|experiment|model|binding|radiation/, 'particles','Interactions conserve quantities','The collision illustrates particles changing state while the bookkeeping quantities remain constrained.']
  ];
  function diagramFor(section,topic,index){
    const fixed=diagrams[topic+':'+index];
    if(fixed)return fixed;
    const title=section.title.toLowerCase();
    const match=visualRules.find(([rule])=>rule.test(title));
    if(!match)return graphFor(section.title,topic);
    const [,kind,heading,caption]=match;
    return {kind,title:heading,caption,interactive:kind==='field'?'field':undefined};
  }
  function graphFor(sectionTitle,topic){
    const title=sectionTitle.toLowerCase();
    const graph={kind:'graph',interactive:undefined};
    if(/worked example/.test(title)){
      if(topic===0)return {...graph,title:'Percentage uncertainty in a measurement',caption:'A larger measured quantity can have the same absolute uncertainty but a smaller percentage uncertainty.',axisX:'Measured length / cm',axisY:'Percentage uncertainty / %'};
      return {...graph,title:'Worked calculation: input and result',caption:'The plotted relationship keeps the input quantity and calculated result in explicit units.',axisX:'Input quantity / unit',axisY:'Calculated result / unit'};
    }
    if(/measurement|uncertainty|data/.test(title))return {...graph,title:'Repeated readings and uncertainty',caption:'Plot each reading against its repeat number. The spread of the points shows random uncertainty.',axisX:'Repeat number',axisY:'Measured length / cm'};
    if(/prefix|si units|estimation/.test(title))return {...graph,title:'Unit scale and conversion',caption:'The same physical quantity is shown on a consistent unit scale before a calculation is made.',axisX:'Length / m',axisY:'Area / m²'};
    if(/graphs|gradient|linearising|evaluation/.test(title))return {...graph,title:'A best-fit line with physical units',caption:'Use widely separated points on the best-fit line to calculate a gradient with units.',axisX:'Time / s',axisY:'Distance / m'};
    if(/excitation|ionisation|evidence/.test(title))return {...graph,title:'Photoelectron energy threshold',caption:'Below the threshold frequency no electrons are emitted; above it, maximum kinetic energy rises with frequency.',axisX:'Frequency / Hz',axisY:'Maximum energy / J'};
    if(/practical method|fringe/.test(title))return {...graph,title:'Fringe position and order',caption:'Successive bright or dark fringes are separated by a near-constant distance in the small-angle approximation.',axisX:'Fringe order / n',axisY:'Position / mm'};
    if(/characteristics|superconduct/.test(title))return {...graph,title:'Current-voltage characteristic',caption:'The gradient and curvature show how a component responds as potential difference changes.',axisX:'Potential difference / V',axisY:'Current / A'};
    if(/charging|transformer|ac/.test(title))return {...graph,title:'Alternating voltage',caption:'An alternating potential difference changes sign periodically; its period and peak value define the waveform.',axisX:'Time / ms',axisY:'Voltage / V'};
    if(/resolution|hr diagram/.test(title))return {...graph,title:'Stars on a Hertzsprung-Russell diagram',caption:'Surface temperature and luminosity identify the main sequence, giants and stellar remnants.',axisX:'Surface temperature / K',axisY:'Luminosity / L☉'};
    if(/eye and ear|vision|hearing|medical images/.test(title))return {...graph,title:'Hearing response across frequency',caption:'Sensitivity depends on frequency, so equal physical intensities do not always produce equal perceived loudness.',axisX:'Frequency / Hz',axisY:'Sound level / dB'};
    if(/electron properties/.test(title))return {...graph,title:'Electron deflection',caption:'Changing the magnetic field changes the curvature of an electron beam, allowing its specific charge to be investigated.',axisX:'Magnetic field / T',axisY:'Orbit radius / m'};
    if(/comparator|limits/.test(title))return {...graph,title:'Amplifier frequency response',caption:'Gain remains approximately constant over a working band before the bandwidth limit causes it to fall.',axisX:'Frequency / Hz',axisY:'Voltage gain'};
    if(/planning|contexts|transfer|revision checkpoints/.test(title))return {...graph,title:'A measured result with uncertainty',caption:'Compare an experimental result with a model or prediction using the uncertainty interval, not only the central value.',axisX:'Independent variable / unit',axisY:'Measured result / unit'};
    if(/young modulus/.test(title))return {...graph,title:'Force-extension relationship',caption:'The gradient of the initial straight-line region gives stiffness; the area under the graph is work done.',axisX:'Extension / mm',axisY:'Force / N'};
    if(/resistivity/.test(title))return {...graph,title:'Potential difference and current',caption:'A potential-difference against current graph gives resistance from its gradient for an ohmic wire.',axisX:'Current / A',axisY:'Potential difference / V'};
    if(/boyle|charles/.test(title))return {...graph,title:'Gas law relationship',caption:'Use kelvin for temperature and consistent units when testing the relationship between pressure, volume and temperature.',axisX:'Volume / m³',axisY:'Pressure / Pa'};
    if(/search coil|flux linkage/.test(title))return {...graph,title:'Induced emf from changing flux',caption:'Induced emf depends on how quickly magnetic flux linkage changes through the search coil.',axisX:'Time / s',axisY:'Induced emf / V'};
    return {...graph,title:sectionTitle+' relationship',caption:'The axes name the physical quantities being compared; use the gradient, intercept or curve shape to test the model.',axisX:'Independent variable / unit',axisY:'Measured quantity / unit'};
  }
  const esc=value=>School.escapeHtml(value);
  const fieldStates=new WeakMap();
  const betaStates=new WeakMap();
  function practicalGuide(section){
    if(!section.groups)return '';
    return '<p class="note-practical-source">'+esc(section.sourceReference)+'</p>'+section.groups.map(group=>{
      const tag=group.ordered?'ol':'ul';
      return '<div class="note-practical-group"><h3>'+esc(group.title)+'</h3><'+tag+'>'+group.points.map(point=>'<li>'+PhysicsMath.prose(point)+'</li>').join('')+'</'+tag+'></div>';
    }).join('');
  }
  function index(topics){
    return '<div class="notes-heading"><div class="section-label">REVISION LIBRARY</div><h1>Topic notes</h1></div><div class="notes-index">'+topics.map((title,i)=>'<button data-note="'+i+'" class="note-topic"><span class="note-number">'+String(i+1).padStart(2,'0')+'</span><span><strong>'+esc(title)+'</strong><small>'+esc(NOTES[i].sections.slice(0,3).map(s=>s.title).join(' · '))+'</small><span class="note-topic-meta">'+NOTES[i].sections.length+' sections</span></span><span aria-hidden="true">&rarr;</span></button>').join('')+'</div>';
  }
  function poster(topic,title){
    const files={0:'measurements',1:'particles',2:'waves',3:'mechanics',4:'electricity',5:'further-mechanics',6:'fields',7:'nuclear',8:'astrophysics',13:'practical-skills'};
    if(!files[topic])return '';
    const url='assets/alevel-posters/'+files[topic]+'.png';
    return '<figure class="gcse-topic-poster alevel-topic-poster"><figcaption><h2>'+esc(title)+' — revision poster</h2><p><a href="'+url+'" target="_blank" rel="noopener">Open full-size poster</a></p></figcaption><a href="'+url+'" target="_blank" rel="noopener" aria-label="Open '+esc(title)+' revision poster full size"><img src="'+url+'" alt="'+esc(title)+' revision poster with illustrated explanations, equations and key terms. Read the notes above for text explanations." width="1448" height="1086" loading="lazy" decoding="async"></a></figure>';
  }
  function topic(note,title,topic,returnQuestion){
    return '<button id="notes-home" class="notes-back">&larr; All topic notes</button><div class="heading notes-heading"><div><div class="section-label">TOPIC '+String(topic+1).padStart(2,'0')+' &middot; REVISION NOTES</div><h1>'+esc(title)+'</h1></div><button id="return-practice" class="secondary">'+(returnQuestion?'Back to question':'Practise this topic')+'</button></div><nav class="notes-toc" aria-label="Note sections">'+note.sections.map((s,i)=>'<a href="#note-section-'+i+'"><span>'+String(i+1).padStart(2,'0')+'</span>'+esc(s.title)+'</a>').join('')+'</nav><div class="notes-reading">'+note.sections.map((section,i)=>{
      const example=/worked example/i.test(section.title),diagram=diagramFor(section,topic,i),visual=diagram;
      const diffraction=topic===1&&section.title==='Energy levels and matter waves';
      const guide=practicalGuide(section)+(diffraction?'<figure class="note-diffraction"><h3>Electron diffraction: an interactive experiment</h3><p>Electron diffraction demonstrates wave behaviour. Try changing the wavelength and number of slits, then measure the path to compare the patterns. This ideal slit model illustrates matter-wave interference; the usual electron diffraction tube uses a crystal lattice.</p><iframe class="electron-diffraction-frame" src="assets/electron-diffraction/index.html?embedded" title="Interactive single-electron diffraction experiment" loading="lazy" style="display:block;width:100%;height:1200px;border:0;border-radius:12px"></iframe></figure>':'');
      const controls=visual&&visual.interactive==='capacitor'?'<div class="note-controls" data-capacitor-controls><div class="note-control-row"><label>Resistance <output data-cap-output="r">10 kΩ</output><input type="range" min="1" max="100" value="10" step="1" data-cap-input="r"></label><label>Capacitance <output data-cap-output="c">100 μF</output><input type="range" min="10" max="1000" value="100" step="10" data-cap-input="c"></label></div><div class="note-control-row note-control-actions"><span>Mode</span><div class="segmented"><button type="button" data-cap-mode="charge" aria-pressed="true">Charge</button><button type="button" data-cap-mode="discharge" aria-pressed="false">Discharge</button></div><strong data-cap-output="tau">τ = 1.00 s</strong></div></div>':'';
      const fieldControls=visual&&visual.interactive==='field'?'<div class="note-controls" data-field-controls><label>Source mass <output data-field-output="mass">10 × 10²⁴ kg</output><input type="range" min="1" max="100" value="10" step="1" data-field-input="mass"></label><p class="answer-help">Newton&rsquo;s law: <span class="note-equation-inline">'+PhysicsMath.format(String.raw`\(a=\frac{GM}{r^2}\)` )+'</span>. Place the test mass in the field, then change the source mass to compare the motion.</p></div>':'';
      const levelControls=visual&&visual.interactive==='levels'?'<div class="note-controls" data-level-controls><label>Energy difference <output data-level-output="gap">3.0 eV</output><input type="range" min="1" max="10" value="3" step="0.5" data-level-input="gap"></label><div class="note-control-row note-control-actions"><strong data-level-output="energy">E_photon = 3.0 eV</strong><strong data-level-output="frequency">f = 7.25 × 10^14 Hz</strong></div></div>':'';
      return '<section class="note-section '+(example?'note-example':'')+'" id="note-section-'+i+'"><div class="note-section-heading"><span class="note-number">'+String(i+1).padStart(2,'0')+'</span><h2>'+esc(section.title)+'</h2></div><div class="note-body">'+(section.reference?'<p class="note-reference">Specification '+esc(section.reference)+'</p>':'')+section.points.map(point=>'<div class="'+(point.startsWith('\\(')?'note-equation':'note-point')+'">'+PhysicsMath.prose(point)+'</div>').join('')+guide+(visual?'<figure class="note-figure '+(visual.interactive?'note-interactive':'')+'"><h3>'+esc(visual.title)+'</h3>'+controls+fieldControls+levelControls+'<canvas data-note-diagram="'+visual.kind+'"'+(visual.interactive?' data-note-interactive="'+visual.interactive+'"':'')+(visual.axisX?' data-note-axis-x="'+esc(visual.axisX)+'"':'')+(visual.axisY?' data-note-axis-y="'+esc(visual.axisY)+'"':'')+' role="img" aria-label="'+esc(visual.title+'. '+visual.caption)+'"></canvas><figcaption>'+esc(visual.caption)+'</figcaption></figure>':'')+'</div></section>';
    }).join('')+poster(topic,title)+'</div><details class="notes-source"><summary>Sources and further reading</summary><p>'+esc(note.source)+'</p></details>';
  }
  function draw(canvas,now=0){
    const w=600,h=280,dpr=Math.min(devicePixelRatio||1,2);canvas.width=w*dpr;canvas.height=h*dpr;
    const c=canvas.getContext('2d');c.scale(dpr,dpr);
    const theme=getComputedStyle(document.documentElement),ink=theme.getPropertyValue('--ink').trim(),muted=theme.getPropertyValue('--muted').trim(),accent=theme.getPropertyValue('--green').trim(),warm=ink;
    c.font=(canvas.clientWidth<450?'19':'15')+'px Arial';c.lineWidth=2;c.lineCap='round';
    const line=(x,y,x2,y2,color=muted)=>{c.strokeStyle=color;c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.stroke();};
    const text=(s,x,y,color=ink)=>{c.fillStyle=color;c.fillText(s,x,y);};
    const arrow=(x,y,x2,y2,color=accent)=>{line(x,y,x2,y2,color);const a=Math.atan2(y2-y,x2-x);line(x2,y2,x2-9*Math.cos(a-.45),y2-9*Math.sin(a-.45),color);line(x2,y2,x2-9*Math.cos(a+.45),y2-9*Math.sin(a+.45),color);};
    const curve=(fn,x0,x1,color=accent)=>{c.strokeStyle=color;c.lineWidth=3;c.beginPath();for(let x=x0;x<=x1;x++){const y=fn(x);if(x===x0)c.moveTo(x,y);else c.lineTo(x,y);}c.stroke();c.lineWidth=2;};
    const dot=(x,y,r=5,color=warm)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();};
    const pulse=(x,y,color=accent)=>{c.strokeStyle=color;c.globalAlpha=.35;c.beginPath();c.arc(x,y,11+8*Math.sin(now/240),0,Math.PI*2);c.stroke();c.globalAlpha=1;dot(x,y,5,color);};
    switch(canvas.dataset.noteDiagram){
      case 'field':{
        const cx=300,cy=142,figure=canvas.closest('figure'),sourceMass=Number(figure.querySelector('[data-field-input="mass"]')?.value||10),storedX=Number(figure.dataset.massX||390),storedY=Number(figure.dataset.massY||100),stateKey=sourceMass+':'+storedX+':'+storedY;
        let state=fieldStates.get(canvas);
        if(!state||state.key!==stateKey){state={key:stateKey,x:storedX,y:storedY,vx:0,vy:0,lastNow:now};fieldStates.set(canvas,state);}
        const dt=Math.min(Math.max((now-state.lastNow)/1000,0),.05),G=6.674e-11,metersPerPixel=1e9,simulationRate=100000000;
        state.lastNow=now;
        const dx=(state.x-cx)*metersPerPixel,dy=(state.y-cy)*metersPerPixel,r=Math.max(Math.hypot(dx,dy),28*metersPerPixel),acceleration=G*(sourceMass*1e24)/(r*r),ax=-acceleration*dx/r,ay=-acceleration*dy/r,simDt=dt*simulationRate;
        state.vx+=ax*simDt;state.vy+=ay*simDt;state.x+=state.vx*simDt/metersPerPixel;state.y+=state.vy*simDt/metersPerPixel;
        if(Math.hypot(state.x-cx,state.y-cy)<30){state.x=cx+(state.x-cx)*30/Math.max(Math.hypot(state.x-cx,state.y-cy),1);state.y=cy+(state.y-cy)*30/Math.max(Math.hypot(state.x-cx,state.y-cy),1);state.vx=0;state.vy=0;}
        figure.dataset.currentMassX=state.x.toFixed(2);figure.dataset.currentMassY=state.y.toFixed(2);
        c.fillStyle=warm;c.beginPath();c.arc(cx,cy,22,0,Math.PI*2);c.fill();text('source',276,184,warm);
        for(let r=42;r<135;r+=24){for(let i=0;i<12;i++){const a=i*Math.PI/6;const x=cx+r*Math.cos(a),y=cy+r*Math.sin(a);arrow(x,y,cx+(r-12)*Math.cos(a),cy+(r-12)*Math.sin(a),accent);}}
        pulse(state.x,state.y);text('test mass',state.x-25,state.y-14);text('field direction: towards mass',365,45,accent);break;}
      case 'motion':{
        const x=90+((now/9)%410),y=205-75*Math.sin((x-90)/410*Math.PI);arrow(62,220,550,220,muted);arrow(62,220,62,35,muted);text('position',72,32);text('time',515,245);dot(x,y,7);arrow(x,y,x+35,y-18,warm);text('velocity',x+40,y-20,warm);c.setLineDash([4,5]);line(x,y,x,220,muted);c.setLineDash([]);break;}
      case 'circuit':{
        const left=160,right=440,top=65,bottom=215;line(left,top,right,top,accent);line(right,top,right,bottom,accent);line(right,bottom,left,bottom,accent);line(left,bottom,left,top,accent);line(270,top,330,top,warm);line(270,bottom,330,bottom,warm);text('cell',284,49,warm);text('load',275,249);const p=(now/5)%((right-left)*2+(bottom-top)*2);let x=left,y=top;if(p<right-left)x=left+p;else if(p<right-left+bottom-top){x=right;y=top+p-(right-left);}else if(p<2*(right-left)+bottom-top){x=right-(p-(right-left)-(bottom-top));y=bottom;}else{x=left;y=bottom-(p-2*(right-left)-(bottom-top));}pulse(x,y);text('charge flow',210,145,accent);break;}
      case 'shm':{
        const equilibrium=300,amplitude=145,phase=now/650;const x=equilibrium+amplitude*Math.sin(phase);line(90,142,510,142,muted);line(equilibrium,60,equilibrium,225,muted);line(x,142,x,85,warm);dot(x,85,8);arrow(x,85,x-(x-equilibrium)*.2,85,warm);text('restoring direction',365,55,warm);text('equilibrium',263,244);break;}
      case 'thermal':{
        const phase=now/400;for(let i=0;i<18;i++){const x=105+(i%6)*78,y=75+Math.floor(i/6)*62;const dx=22*Math.sin(phase+i),dy=16*Math.cos(phase*1.17+i);dot(x,y,4,accent);arrow(x,y,x+dx,y+dy,warm);}text('random molecular motion',205,252,accent);break;}
      case 'particles':{
        const phase=(now/1200)%1;const x1=150+120*phase,y1=170-75*phase,x2=450-120*phase,y2=170-75*phase;dot(x1,y1,7,accent);dot(x2,y2,7,warm);if(phase>.45){arrow(x1,y1,270,105,accent);arrow(x2,y2,330,105,warm);}else{arrow(x1,y1,x1+42,-22+y1,accent);arrow(x2,y2,x2-42,-22+y2,warm);}text('before',115,225);text('after interaction',395,225);break;}
      case 'beta':{
        const vertexX=285,vertexY=142,figure=canvas.closest('figure');
        let state=betaStates.get(canvas);
        if(!state){state={n:{x:75,y:142},p:{x:520,y:142},e:{x:500,y:65},nu:{x:490,y:220},drag:null};betaStates.set(canvas,state);}
        const input={x:2*vertexX-state.n.x-state.p.x,y:2*vertexY-state.n.y-state.p.y};
        if(state.lastInput&&(state.lastInput.x!==input.x||state.lastInput.y!==input.y)&&state.drag!=='e'&&state.drag!=='nu'){state.nu.x=vertexX+input.x-(state.e.x-vertexX);state.nu.y=vertexY+input.y-(state.e.y-vertexY);}
        state.lastInput=input;
        figure.dataset.particlePositions=JSON.stringify({n:state.n,p:state.p,e:state.e,nu:state.nu});
        if(state.drag==='e'){state.nu.x=vertexX+input.x-(state.e.x-vertexX);state.nu.y=vertexY+input.y-(state.e.y-vertexY);}
        if(state.drag==='nu'){state.e.x=vertexX+input.x-(state.nu.x-vertexX);state.e.y=vertexY+input.y-(state.nu.y-vertexY);}
        const clampParticle=particle=>{particle.x=Math.max(28,Math.min(572,particle.x));particle.y=Math.max(28,Math.min(252,particle.y));};
        clampParticle(state.n);clampParticle(state.p);clampParticle(state.e);clampParticle(state.nu);
        arrow(state.n.x,state.n.y,vertexX,vertexY,accent);arrow(vertexX,vertexY,state.p.x,state.p.y,accent);dot(vertexX,vertexY,5,warm);
        text('n',state.n.x-8,state.n.y-14,accent);text('p',state.p.x+8,state.p.y-14,accent);
        c.setLineDash([6,5]);line(vertexX,vertexY,390,75,warm);c.setLineDash([]);text('W−',330,94,warm);
        arrow(vertexX,vertexY,state.e.x,state.e.y,warm);arrow(vertexX,vertexY,state.nu.x,state.nu.y,accent);dot(state.e.x,state.e.y,6,warm);dot(state.nu.x,state.nu.y,6,accent);
        text('e−',state.e.x+8,state.e.y-8,warm);text('ν̄e',state.nu.x+8,state.nu.y+14,accent);text('Drag n, p, e− or ν̄e',205,265,muted);
        text('p⃗n = p⃗p + p⃗e + p⃗ν',350,245,accent);break;}
      case 'optics':{
        const x=85+((now/10)%410),focus=320;line(65,140,550,140,muted);line(focus,52,focus,228,muted);for(let i=-1;i<=1;i++){const y=105+i*35;line(65,y,x,y,accent);line(x,y,focus,140,accent);}text('incident rays',75,76,accent);text('focus',focus-16,244,warm);break;}
      case 'astro':{
        const phase=now/1800;dot(300,140,25,warm);for(let i=0;i<5;i++){c.strokeStyle=i%2?muted:accent;c.globalAlpha=.45;c.beginPath();c.ellipse(300,140,55+i*37,26+i*19,phase+i*.2,0,Math.PI*2);c.stroke();c.globalAlpha=1;}const x=300+115*Math.cos(phase),y=140+65*Math.sin(phase);pulse(x,y);text('orbit / observed signal',205,252,accent);break;}
      case 'wave':
        arrow(55,145,560,145,muted);arrow(55,225,55,30,muted);text('Displacement',65,28);text('Distance',490,252);
        curve(x=>145-60*Math.sin((x-65)*Math.PI*2/220-now/260),65,550);
        arrow(120,55,340,55,warm);arrow(340,55,120,55,warm);text('Wavelength',187,43,warm);
        c.setLineDash([4,5]);line(120,60,120,85);line(340,60,340,85);c.setLineDash([]);
        c.setLineDash([4,5]);line(340,85,395,85);c.setLineDash([]);arrow(395,145,395,85,warm);text('Amplitude',405,100,warm);text('0',35,150);break;
      case 'levels':
        const levelFigure=canvas.closest('figure'),gap=Number(levelFigure.querySelector('[data-level-input="gap"]')?.value||3),photonEnergy=gap*1.602e-19,frequency=photonEnergy/6.626e-34,levelPhase=(now/1800)%1;
        line(100,65,440,65,accent);line(100,205,440,205,accent);text('E2 = E1 + '+gap.toFixed(1)+' eV',105,45);text('E1',105,238);
        const levelY=72+63*Math.min(levelPhase*2,1);arrow(235,levelY,235,198,warm);dot(235,levelY,7,warm);text('Electron',125,132);text('transition',125,151);
        const photonX=280+190*levelPhase;curve(x=>133+9*Math.sin((x-photonX)/8),photonX,Math.min(photonX+75,540),warm);arrow(photonX+55,133,Math.min(photonX+85,555),133,warm);text('Photon leaves',340,173);text('Eγ = '+gap.toFixed(1)+' eV',325,195);text('f = '+(frequency/1e14).toFixed(2)+' × 10^14 Hz',325,215);
        arrow(65,220,65,45,muted);c.save();c.translate(35,175);c.rotate(-Math.PI/2);text('Energy',0,0);c.restore();break;
      case 'decay':{
        arrow(65,220,555,220,muted);arrow(65,220,65,32,muted);text('Voltage / V0',75,27);
        const figure=canvas.closest('figure'),interactive=canvas.dataset.noteInteractive==='capacitor';
        const resistance=interactive?Number(figure.querySelector('[data-cap-input="r"]').value):10;
        const capacitance=interactive?Number(figure.querySelector('[data-cap-input="c"]').value):100;
        const tau=interactive?resistance*capacitance/1000:1;
        const charging=interactive?figure.querySelector('[data-cap-mode="charge"]').getAttribute('aria-pressed')==='true':false;
        const graphWidth=470,graphHeight=170,graphDuration=interactive?10:5*tau;
        curve(x=>{const elapsed=((x-65)/graphWidth)*graphDuration;const value=charging?1-Math.exp(-elapsed/tau):Math.exp(-elapsed/tau);return 220-graphHeight*value;},65,535);
        const tauX=65+graphWidth*Math.min(tau/graphDuration,1),oneTauValue=charging?1-1/Math.E:1/Math.E,oneTauY=220-graphHeight*oneTauValue;
        c.setLineDash([5,5]);line(65,oneTauY,tauX,oneTauY,warm);line(tauX,oneTauY,tauX,220,warm);c.setLineDash([]);
        text('1',40,55);text('0',40,225);text(oneTauValue.toFixed(2),12,oneTauY+5,warm);
        for(let i=1;i<=4;i++){const tick=graphDuration*i/4;line(65+graphWidth*i/4,220,65+graphWidth*i/4,225);text(tick.toFixed(tick<10?1:0),57+graphWidth*i/4,243);}
        text(interactive?'Time / s':'Time / RC',478,265);
        if(interactive){const elapsed=(now/900%graphDuration);const value=charging?1-Math.exp(-elapsed/tau):Math.exp(-elapsed/tau);const x=65+graphWidth*(elapsed/graphDuration);pulse(x,220-graphHeight*value,warm);text(charging?'Charging':'Discharging',260,92,warm);text('τ = RC = '+tau.toFixed(2)+' s',260,115,warm);}else{text('After one time constant',260,92);text('V = V0 / e',260,115,warm);}break;}
      case 'graph':
        arrow(65,225,550,225,muted);arrow(65,225,65,32,muted);text(canvas.dataset.noteAxisY||'Measured quantity / unit',75,28);text(canvas.dataset.noteAxisX||'Independent variable / unit',360,260);
        [[115,195],[200,162],[290,126],[375,103],[465,67]].forEach(([x,y])=>{line(x,y-15,x,y+15,warm);line(x-6,y-15,x+6,y-15,warm);line(x-6,y+15,x+6,y+15,warm);c.fillStyle=ink;c.beginPath();c.arc(x,y,4,0,Math.PI*2);c.fill();});
        line(90,207,510,51,accent);text('Best fit',360,45,accent);text('Arbitrary units',82,249);break;
    }
  }
  let animationFrame=0;
  const drawAll=()=>{
    cancelAnimationFrame(animationFrame);
    bindControls();
    bindFieldInteractions();
    const canvases=[...document.querySelectorAll('[data-note-diagram]')];
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasInteractive=canvases.some(canvas=>canvas.dataset.noteInteractive);
    const render=now=>{
      canvases.forEach(canvas=>draw(canvas,reduced&&!hasInteractive?0:now));
      if((!reduced||hasInteractive)&&canvases.length)animationFrame=requestAnimationFrame(render);
    };
    render(0);
  };
  function bindControls(){
    document.querySelectorAll('[data-cap-output],[data-field-output],[data-level-output]').forEach(output=>{
      output.innerHTML=PhysicsMath.format(output.textContent);
    });
    document.querySelectorAll('[data-capacitor-controls]').forEach(controls=>{
      controls.querySelectorAll('[data-cap-input]').forEach(input=>input.oninput=()=>{
        const r=Number(controls.querySelector('[data-cap-input="r"]').value),c=Number(controls.querySelector('[data-cap-input="c"]').value);
        controls.querySelector('[data-cap-output="r"]').innerHTML=PhysicsMath.format(r+' kΩ');
        controls.querySelector('[data-cap-output="c"]').innerHTML=PhysicsMath.format(c+' μF');
        controls.querySelector('[data-cap-output="tau"]').innerHTML=PhysicsMath.format('τ = '+(r*c/1000).toFixed(2)+' s');
        drawAll();
      });
      controls.querySelectorAll('[data-cap-mode]').forEach(button=>button.onclick=()=>{
        controls.querySelectorAll('[data-cap-mode]').forEach(option=>option.setAttribute('aria-pressed',String(option===button)));
        drawAll();
      });
    });
    document.querySelectorAll('[data-field-controls]').forEach(controls=>{
      const input=controls.querySelector('[data-field-input="mass"]');
      input.oninput=()=>{
        controls.querySelector('[data-field-output="mass"]').innerHTML=PhysicsMath.format(input.value+' × 10²⁴ kg');
        drawAll();
      };
    });
    document.querySelectorAll('[data-level-controls]').forEach(controls=>{
      const input=controls.querySelector('[data-level-input="gap"]');
      input.oninput=()=>{
        const gap=Number(input.value),frequency=gap*1.602e-19/6.626e-34;
        controls.querySelector('[data-level-output="gap"]').innerHTML=PhysicsMath.format(gap.toFixed(1)+' eV');
        controls.querySelector('[data-level-output="energy"]').innerHTML=PhysicsMath.format('E_photon = '+gap.toFixed(1)+' eV');
        controls.querySelector('[data-level-output="frequency"]').innerHTML=PhysicsMath.format('f = '+(frequency/1e14).toFixed(2)+' × 10^14 Hz');
        drawAll();
      };
    });
  }
  function bindFieldInteractions(){
    document.querySelectorAll('[data-note-interactive="field"]').forEach(canvas=>{
      const figure=canvas.closest('figure');
      const placeMass=event=>{
        const bounds=canvas.getBoundingClientRect();
        figure.dataset.massX=Math.max(28,Math.min(572,(event.clientX-bounds.left)/bounds.width*600));
        figure.dataset.massY=Math.max(28,Math.min(252,(event.clientY-bounds.top)/bounds.height*280));
        drawAll();
      };
      canvas.onpointerdown=event=>{canvas.setPointerCapture(event.pointerId);placeMass(event);};
      canvas.onpointermove=event=>{if(canvas.hasPointerCapture(event.pointerId))placeMass(event);};
      canvas.onpointerup=event=>{if(canvas.hasPointerCapture(event.pointerId))canvas.releasePointerCapture(event.pointerId);};
    });
    document.querySelectorAll('[data-note-interactive="beta"]').forEach(canvas=>{
      const figure=canvas.closest('figure'),state=betaStates.get(canvas);
      const particles=()=>betaStates.get(canvas);
      const placeParticle=event=>{
        const current=particles(),bounds=canvas.getBoundingClientRect(),x=Math.max(28,Math.min(572,(event.clientX-bounds.left)/bounds.width*600)),y=Math.max(28,Math.min(252,(event.clientY-bounds.top)/bounds.height*280));
        current[current.drag].x=x;current[current.drag].y=y;drawAll();
      };
      canvas.onpointerdown=event=>{
        const bounds=canvas.getBoundingClientRect(),x=(event.clientX-bounds.left)/bounds.width*600,y=(event.clientY-bounds.top)/bounds.height*280,current=particles();
        const nearest=Object.entries({n:current.n,p:current.p,e:current.e,nu:current.nu}).sort((a,b)=>Math.hypot(a[1].x-x,a[1].y-y)-Math.hypot(b[1].x-x,b[1].y-y))[0];
        if(Math.hypot(nearest[1].x-x,nearest[1].y-y)>42)return;
        current.drag=nearest[0];canvas.setPointerCapture(event.pointerId);placeParticle(event);
      };
      canvas.onpointermove=event=>{if(canvas.hasPointerCapture(event.pointerId))placeParticle(event);};
      canvas.onpointerup=event=>{if(canvas.hasPointerCapture(event.pointerId))canvas.releasePointerCapture(event.pointerId);particles().drag=null;};
    });
  }
  new MutationObserver(drawAll).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme','data-palette']});
  window.addEventListener('message',event=>{
    if(event.origin!==location.origin||event.data?.type!=='electron-diffraction-height')return;
    const frame=document.querySelector('.electron-diffraction-frame');
    if(frame&&event.source===frame.contentWindow&&Number.isFinite(event.data.height))frame.style.height=Math.max(400,Math.min(3000,event.data.height))+'px';
  });
  return {index,topic,drawAll};
})();
