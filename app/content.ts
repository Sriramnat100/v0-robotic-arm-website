// All the words and numbers on the site live here.
// Edit this file to update the page; app/page.tsx only handles layout.

export const updated = 'Dec 23, 2026'

export const linkedin = 'https://www.linkedin.com/in/sriramnat/'

export type Status = 'done' | 'in-progress' | 'next'

// ---------- Phase ----------

export const phase = {
  name: 'Phase 1',
  latest: 'Update 4: inverse kinematics',
  latestHref: '/log#update-4',
  latestLabel: 'Read update 4',
}

// ---------- The updates (the log / newspaper) ----------

export const updates: {
  n: number
  id: string
  status: Status
  dates: string
  short: string
  headline: string
  dek: string
  thumb: string | null
}[] = [
  {
    n: 1,
    id: 'update-1',
    status: 'done',
    dates: 'Early Nov – Nov 19',
    short: 'Build',
    thumb: '/media/follower-lab.jpg',
    headline: 'Building the arm',
    dek: 'Getting the kit, printing the parts, and putting together two arms: one I move, one that copies me.',
  },
  {
    n: 2,
    id: 'update-2',
    status: 'done',
    dates: 'Nov 18 – Nov 22',
    short: 'Experiments',
    thumb: '/media/showtime-sim-poster.jpg',
    headline: 'Servo tests, a face tracker, and a dance',
    dek: 'Messing around with the real hardware, one small Python file at a time.',
  },
  {
    n: 3,
    id: 'update-3',
    status: 'in-progress',
    dates: 'Nov 23 – now',
    short: 'Van in a box',
    thumb: '/media/demo-van-poster.jpg',
    headline: 'Teaching it how to move objects',
    dek: '50 demonstrations, an ACT policy trained overnight, and a game where I write the robot’s brain myself.',
  },
  {
    n: 4,
    id: 'update-4',
    status: 'in-progress',
    dates: 'Dec 22 – now',
    short: 'Inverse kinematics',
    thumb: '/media/ik/six-joints.png',
    headline: 'Telling the arm exactly where to go',
    dek: 'Inverse kinematics: turning a spot on the desk into joint angles, using math instead of a neural net.',
  },
  {
    n: 5,
    id: 'update-5',
    status: 'next',
    dates: 'Coming soon',
    short: 'Desk organizer',
    thumb: null,
    headline: 'A robot that organizes my desk',
    dek: 'The next task once the arm can grab one object.',
  },
]

// ---------- Update 1: building the arm ----------

export const buildLog = [
  { date: 'Early Nov', text: 'Parts printing. Learned MuJoCo with the official SO-101 model in the meantime.' },
  { date: 'Nov 16', text: 'Found both servo drivers and gave every servo its ID, 1 to 6 on each arm.' },
  { date: 'Nov 18', text: 'Follower arm assembled and calibrated.' },
  { date: 'Nov 19', text: 'Leader arm assembled and calibrated. First teleop: two arms, one moving the other.' },
]

export const specs = [
  { k: 'Arms', v: 'SO-101 leader + follower, 3D printed' },
  { k: 'Joints', v: 'shoulder pan, shoulder lift, elbow, wrist flex, wrist roll, gripper' },
  { k: 'Servos', v: '12 Feetech serial-bus servos, one servo driver per arm' },
  { k: 'Camera', v: 'iPhone via Continuity Camera, 1280×720 at 30 fps' },
  { k: 'Software', v: 'LeRobot 0.6.1, MuJoCo, PyTorch' },
  { k: 'Compute', v: 'MacBook Pro, Apple M5, 16 GB' },
]

// ---------- Update 2: servo tests and experiments ----------

export const faceTracker = {
  file: '05_face_tracker.py',
  title: 'Face tracker',
  body: 'The arm watches me through the laptop camera and turns to follow my face. Move left and it pans left. Duck down and it looks down. The first project where the robot reacts to what it sees.',
}

export const projects = [
  {
    file: '01_read_position.py',
    title: 'Read the arm',
    body: 'Torque off, move the arm by hand, and it prints all six joint angles every time I hold a pose still.',
  },
  {
    file: '02_move_servo.py',
    title: 'Wave',
    body: 'Ask how many waves, then swing the base side to side while the wrist and gripper flap.',
  },
  {
    file: '03_mini_teleop.py',
    title: 'Mini teleop',
    body: 'My own version of LeRobot’s teleoperation: read the leader, write the follower, in a loop.',
  },
  {
    file: '06_muscle_memory.py',
    title: 'Muscle memory',
    body: 'Wiggle the leader for a few seconds, then the follower plays the move back on its own. The core idea behind recording a dataset.',
  },
]

export const showtime = {
  file: '07_showtime.py',
  title: 'Showtime',
  body: 'A 55-second personality routine. The arm wakes up, stretches, looks around, notices the camera, waves, dances, bows and goes back to sleep.',
  ideas: [
    'Keyframes: the show is a list of poses with times',
    'Easing: every move starts and stops gently',
    'Oscillators: sine waves for breathing, waving and dancing',
    'Sim first: previewed in MuJoCo before the real arm moved',
  ],
}

// ---------- Update 3: van in the box ----------

export const vanLog = [
  { date: 'Nov 23', text: 'Picked the task, set up an iPhone as the robot’s camera, recorded a 4-demo test.' },
  { date: 'Nov 27', text: '50 demos recorded at 5 van spots. All 50 ended with the van in the box.' },
  { date: 'Nov 28', text: 'Free Colab training died twice. Moved training to my Mac.' },
  { date: 'Nov 29', text: '30,000 training steps done overnight. Desk check.' },
  { date: 'Nov 28 – Dec 2', text: 'Wrote four robot brains by hand and graded them in simulation.' },
  { date: 'Dec 3', text: 'Built and trained my own neural-net brain. Best quiz score yet, still no vans.' },
  {
    date: 'Dec 20 – 21',
    text: 'Back from finals. Gave my neural net more inputs: the van’s position, then the arm’s grab and drop poses. Bonus 3 got a van in the box.',
  },
]

export const learningSteps = [
  {
    n: '1',
    title: 'Record',
    body: 'I drive the leader arm and LeRobot records the camera and all six joints, 30 times a second. 10 demos at each of 5 van spots so it can’t just memorize one location.',
  },
  {
    n: '2',
    title: 'Train',
    body: 'ACT (Action Chunking with Transformers) looks at the camera frame and the joint angles and predicts the next 100 joint targets at once. 30,000 steps, batch size 8, on the Mac’s GPU.',
  },
  {
    n: '3',
    title: 'Check',
    body: 'Before trusting it with the real arm, I scored its predictions against recorded demos, including one it never saw.',
  },
]

// Desk check: average joint error in degrees over a 100-step prediction.
// "Doing nothing" = predicting the arm stays where it is.
export const deskCheck = [
  {
    group: 'Demos it trained on',
    bars: [
      { label: 'ACT policy', value: 3.5, display: '3–4°', primary: true },
      { label: 'Doing nothing', value: 26, display: '26°', primary: false },
    ],
  },
  {
    group: 'A demo it never saw',
    bars: [
      { label: 'ACT policy', value: 14.1, display: '14.1°', primary: true },
      { label: 'Doing nothing', value: 21, display: '21°', primary: false },
    ],
  },
]

export const brains = [
  { level: '0', name: 'Statue', idea: 'Never moves.', vans: 0, quiz: 3.8, solo: 37.7 },
  { level: '1', name: 'Parrot', idea: 'Replays one of my demos, step by step.', vans: 1, quiz: 19.9, solo: 19.3 },
  {
    level: '2',
    name: 'Average Parrot',
    idea: 'Averages every demo at each moment in time.',
    vans: 0,
    quiz: 14.3,
    solo: 14.1,
  },
  {
    level: '3',
    name: 'Lookup',
    idea: 'Finds the closest moment in my demos (joints + time) and does what I did next.',
    vans: 1,
    quiz: 4.4,
    solo: 20.3,
  },
  {
    level: '4',
    name: 'Neural net',
    idea: 'A small network I wrote and trained myself: joint angles + time in, next move out.',
    vans: 0,
    quiz: 2.4,
    solo: 21.6,
  },
  {
    level: 'B2',
    name: 'Net + van position',
    idea: 'Level 4, plus the van’s x, y position as 2 extra inputs.',
    vans: 0,
    quiz: 2.4,
    solo: 18.9,
  },
  {
    level: 'B3',
    name: 'Net + grab and drop poses',
    idea: 'Plus the arm’s joint angles at the moments the gripper closed on the van and opened over the box.',
    vans: 1,
    quiz: 2.5,
    solo: 19.1,
  },
  {
    level: 'B3.5',
    name: 'Bonus 3 + weighted gripper rows',
    idea: 'Same net, but the moments the gripper opens or closes count 20× when it scores its guesses.',
    vans: 0,
    quiz: 3.1,
    solo: 45.3,
  },
]

// ---------- Brain notes page (/brains): my notes on every brain, in my words ----------
// `level` matches brains[].level (for the score). `code` is the class name in brain-code.ts.

export const brainNotesIntro = 'Here, I’m building up different ways to get the robot to move.'

export const brainNotes: {
  id: string
  date: string // when it was graded (judge_results/scoreboard.json)
  short: string
  label: string
  title: string
  level: string
  code: string
  body: string[]
  formula?: string
  question?: { q: string; a: string }
}[] = [
  {
    id: 'level-0',
    date: 'Nov 28',
    short: 'Statue',
    label: 'Level 0',
    title: 'The Statue',
    level: '0',
    code: 'Level0',
    body: ['In this level the robot just stays where it already is. Whatever state you give it, it stays there and doesn’t move.'],
  },
  {
    id: 'level-1',
    date: 'Dec 2',
    short: 'Parrot',
    label: 'Level 1',
    title: 'The Parrot',
    level: '1',
    code: 'Level1',
    body: [
      'All the parrot does is go through everything in the first recording and return whatever is in that recording at time t.',
    ],
  },
  {
    id: 'level-2',
    date: 'Dec 2',
    short: 'Average Parrot',
    label: 'Level 2',
    title: 'Average Parrot',
    level: '2',
    code: 'Level2',
    body: [
      'Instead of just taking from the very first recording, this parrot averages out all the recordings. At every time t, it takes the average value from all of them.',
    ],
  },
  {
    id: 'level-3',
    date: 'Dec 2',
    short: 'Closest State',
    label: 'Level 3',
    title: 'Closest State',
    level: '3',
    code: 'Level3',
    body: [
      'This code calculates a weighted score using the joints and the time, finds the closest state in the whole data, and returns that state’s action. The formula is:',
    ],
    formula: 'score = (how far off the 6 joints are, added up) + 0.5 × (how many frames apart in time)',
  },
  {
    id: 'level-4',
    date: 'Dec 3',
    short: 'First neural network',
    label: 'Level 4',
    title: 'The first neural network',
    level: '4',
    code: 'Level4',
    body: [
      'We train the neural network using every single state and its matching time as inputs. The act function takes in time as an input as well.',
    ],
  },
  {
    id: 'bonus-2',
    date: 'Dec 20',
    short: 'Van position',
    label: 'Bonus 2',
    title: 'The neural network + the van’s (x, y) position',
    level: 'B2',
    code: 'Bonus2',
    body: [
      'This time we were given the van’s x, y position as an input, calculated by Claude. We passed in 9 inputs and got 6 outputs.',
    ],
  },
  {
    id: 'bonus-3',
    date: 'Dec 21',
    short: 'Gripper positions',
    label: 'Bonus 3',
    title: 'The neural network + the gripper’s open and closed positions',
    level: 'B3',
    code: 'Bonus3',
    body: [
      'This one was pretty similar to the last one, except we threw in the gripper’s open and closed positions, because the gripper wasn’t opening properly before. That’s really because the gripper mostly doesn’t change much. It only opens and closes to hold and release the van.',
      'The gripper starts closed, the habit says “stay closed,” and it never opens, so it can’t grab or let go properly.',
    ],
    question: {
      q: 'How does adding more inputs actually train the neural net?',
      a: 'Knob settings that give gripper angles closer to yours are what it ends up with. Whatever “math” that takes, the net stumbles into it through the nudging.',
    },
  },
  {
    id: 'bonus-3-5',
    date: 'Dec 21',
    short: 'Gripper weights',
    label: 'Bonus 3.5',
    title: 'The weights on the gripper',
    level: 'B3.5',
    code: 'Bonus3_5',
    body: ['The only change is how much each row counts for the gripper when the net measures how wrong it is.'],
  },
]

export const brainLessons = [
  {
    title: 'The Statue has the best quiz score and zero vans.',
    body: 'My arm barely moves between two frames, so “stay put” is almost always close to the next move. A low one-step error can hide a brain that does nothing.',
  },
  {
    title: 'Lookup froze at the start line.',
    body: 'Its resting pose matched the end of every recording, where I’d parked the arm, so it “copied” me sitting still. Adding time to the lookup fixed it.',
  },
  {
    title: 'The neural net aced the quiz and drove in circles.',
    body: 'Best quiz score yet, but driving alone, its small mistakes snowballed into poses I never showed it, and the arm got stuck swinging in a loop. Giving it the time as an extra input stopped the loop.',
  },
  {
    title: 'A bigger network drove worse.',
    body: 'More weights, more layers and longer training all improved the quiz and hurt the solo run. Training on slightly jiggled arm positions was the one tweak that helped: solo miss from about 40° down to 25°.',
  },
]

export const vanTodo = [
  { title: 'Real eyes', body: 'Find the van with the camera instead of reading its position from the simulator.' },
  {
    title: 'Real arm, real score',
    body: 'Run the trained policy and my own brains on the follower arm and count real vans in the box.',
  },
]

// ---------- Update 4: inverse kinematics (short version in /log, full version in /ik) ----------

export const ikSummary = {
  lede: 'The van brains learned to move by copying my recordings. This time I give the arm a spot on the desk and calculate the angle for every joint. No recordings and no training, just triangles.',
  status:
    'The base, shoulder and elbow are coded. The math for the other joints is worked out but not coded yet, and none of this has run on the real arm.',
}

export const ikSections: {
  id: string
  label: string
  short: string
  title: string
  body: string[]
  formula?: string
  demo?: { kind: 'base' | 'reach' | 'wrist' | 'twist'; caption: string } // drawn by components/ik-demos.tsx
  images: { src: string; w: number; h: number; alt: string; caption: string }[]
}[] = [
  {
    id: 'six-joints',
    label: 'Start here',
    short: 'The arm',
    title: 'Six joints, one spot to reach',
    body: [
      'From the side, the upper arm and the forearm make a triangle. From above, the whole arm is just a straight line. So the base turns to face the object, and everything after that is a flat, 2D problem.',
    ],
    images: [
      {
        src: '/media/ik/six-joints.png',
        w: 1031,
        h: 426,
        alt: 'Side view of the SO-101 with its six joints numbered: base rotation, shoulder, elbow, wrist bend, wrist twist and gripper',
        caption: 'The six joints. The shoulder and elbow came first.',
      },
      {
        src: '/media/ik/arm-views.png',
        w: 785,
        h: 1030,
        alt: 'The arm from the side, where the elbow bend is visible, and from above, where the arm is a straight line',
        caption: 'The same pose from the side and from above.',
      },
    ],
  },
  {
    id: 'joint-1',
    label: 'Joint 1',
    short: 'Base',
    title: 'Turn to face the object',
    body: [
      'Looking down from above, how far forward and how far left the object is make a right triangle. Inverse tan gives the turn. Move the object either way and the angle changes.',
    ],
    formula: 'base = inverse tan (left / forward)',
    demo: { kind: 'base', caption: 'Looking down from above. Drag the ball around.' },
    images: [
      {
        src: '/media/ik/joint-1-base.png',
        w: 1046,
        h: 537,
        alt: 'Top view of the arm turned 26.6 degrees to face an object 20 cm forward and 10 cm left',
        caption: '20 cm forward and 10 cm left means turning 26.6°.',
      },
      {
        src: '/media/ik/joint-1-three-spots.svg',
        w: 680,
        h: 430,
        alt: 'Three top views with the ball in different spots, needing base turns of 0, 27 and 45 degrees',
        caption: 'Three spots, three different turns.',
      },
    ],
  },
  {
    id: 'joints-2-3',
    label: 'Joints 2 + 3',
    short: 'Shoulder and elbow',
    title: 'The triangle that does the reaching',
    body: [
      'From the side, the arm makes a triangle. I already know two sides: the upper arm (F) and the forearm (G). a² + b² = c² gives the third one, the straight distance from the shoulder to the wrist (H).',
      'Once I know all three sides, the law of cosines gives any angle in the triangle. I use it twice: once for the elbow (C), and once for part of the shoulder (B). The rest of the shoulder is A, how far up the wrist is from flat, which is just inverse tan again.',
    ],
    formula:
      'Law of cosines\ncos C = (F² + G² − H²) / (2 × F × G)\ncos B = (F² + H² − G²) / (2 × F × H)\n\nelbow = C\nshoulder = A + B',
    demo: { kind: 'reach', caption: 'Drag the wrist. Light blue is everywhere it can go.' },
    images: [
      {
        src: '/media/ik/joints-2-3-shoulder-elbow.png',
        w: 1049,
        h: 616,
        alt: 'Side view of the real arm with the triangle F, G, H drawn on it, and the law of cosines steps giving elbow 74.3 and shoulder 81.8 degrees',
        caption: 'The triangle on the actual arm, reaching 14 cm forward and 6 cm up.',
      },
      {
        src: '/media/ik/shoulder-elbow-angles.svg',
        w: 680,
        h: 400,
        alt: 'The arm triangle for a wrist 14 cm forward and 6 cm up, with A 23.2, B 58.6 and C 74.3 degrees',
        caption: 'The same triangle without the arm: elbow 74.3°, shoulder 23.2 + 58.6 = 81.8°.',
      },
    ],
  },
  {
    id: 'joint-4',
    label: 'Joint 4',
    short: 'Wrist bend',
    title: 'Point the gripper down',
    body: [
      'The forearm already slopes down a little. The wrist bends the rest of the way until the gripper points straight down, which is 90° below flat.',
      'The 90 is a choice. For a different gripper angle, swap it for the angle I want.',
    ],
    formula: 'slope = 180 − shoulder − elbow        wrist bend = 90 − slope',
    demo: { kind: 'wrist', caption: 'Drag the wrist, and slide to point the gripper somewhere other than straight down.' },
    images: [
      {
        src: '/media/ik/joint-4-wrist-bend.png',
        w: 1022,
        h: 616,
        alt: 'Side view of the arm with the wrist bending 66.1 degrees so the gripper points straight down',
        caption: 'The forearm slopes down 23.9°, so the wrist bends the other 66.1°.',
      },
      {
        src: '/media/ik/joint-4-why.svg',
        w: 680,
        h: 430,
        alt: 'Diagram showing the shoulder angle, elbow angle and forearm slope adding up to 180 degrees under a flat line',
        caption: 'Where the 180 comes from: three angles sitting under one flat line.',
      },
    ],
  },
  {
    id: 'joint-5',
    label: 'Joint 5',
    short: 'Wrist twist',
    title: 'Line the jaws up',
    body: [
      'The jaws should close across the short side of an object. Turning the base already turned the jaws, so the wrist only twists by what’s left over. A ball is the same from every side, so it needs no twist.',
      'For something like an eraser, a neural net traces the outline, then plain math finds its center and tilt.',
    ],
    formula: 'twist = angle the jaws need − base angle',
    demo: { kind: 'twist', caption: 'Looking down from above. Turn the pencil or the base, then twist the wrist to match.' },
    images: [
      {
        src: '/media/ik/joint-5-pencil.svg',
        w: 680,
        h: 330,
        alt: 'Top view of a tilted pencil with untwisted jaws hitting it at a slant, then twisted jaws closing across its thin side',
        caption: 'Why the twist matters.',
      },
      {
        src: '/media/ik/joint-5-wrist-twist.png',
        w: 1039,
        h: 494,
        alt: 'The jaws close along 26.6 degrees but need 60 degrees, so the wrist twists 33.4 degrees',
        caption: 'The base already turned the jaws 26.6°, so the wrist twists 33.4° to reach 60°.',
      },
      {
        src: '/media/ik/eraser-tilt.svg',
        w: 680,
        h: 390,
        alt: 'An eraser going from outline, to center and 30 degree tilt, to jaws closing across its short side',
        caption: 'From outline to grip: the plan for objects that aren’t round.',
      },
    ],
  },
  {
    id: 'joint-6',
    label: 'Joint 6',
    short: 'Gripper',
    title: 'Open wide, then close until it pushes back',
    body: [
      'You can calculate exactly how far to open, and the picture shows how. But I don’t really need to: open wide, then close until the motor feels the object.',
    ],
    images: [
      {
        src: '/media/ik/joint-6-gripper.png',
        w: 1042,
        h: 566,
        alt: 'The two gripper jaws opened about 35 degrees around a 3 cm ball',
        caption: 'The math, if I ever want it: a 5 cm opening is about 35°.',
      },
    ],
  },
]

// ---------- Update 5: desk organizer ----------

export const deskOrganizer = {
  body: 'Once the arm can reach for one object and grab it, the next task is a desk organizer: picking up the pencils, pens and erasers on my desk and putting them back in the pencil box. Neural nets will be the eyes, and inverse kinematics will do the moving.',
}

// ---------- Field notes (sidebars). `update` = which update they appear in. ----------

export const fieldNotes = [
  {
    update: 1,
    title: 'Calibration writes limits into the servos.',
    body: 'My first try skipped moving the base joint, and the servo itself stored a useless range for it. Now I check every joint’s range after calibrating.',
  },
  {
    update: 2,
    title: 'Holding the arm while torque is on overloads a servo.',
    body: 'The wrist threw overload errors twice. A hands-off load test showed the servo was fine. I was the problem.',
  },
  {
    update: 3,
    title: 'The iPhone camera only works at 1280×720.',
    body: 'Asking for 640×480 delivers 640×360 frames and fails. The camera index also swaps whenever the phone reconnects.',
  },
  {
    update: 3,
    title: 'Recording froze after every demo.',
    body: 'Saving video between demos stalled for seconds and looked like a crash. Streaming encoding fixed it.',
  },
  {
    update: 3,
    title: 'Free Colab dies when your laptop does.',
    body: 'Lost a run at step 6,692 with nothing saved. Now I save a checkpoint every 2,000 steps and train locally.',
  },
  {
    update: 3,
    title: 'A policy trained on a GPU looks for that GPU.',
    body: 'Running it on the Mac falls back to “cuda” from training unless you pass the device yourself.',
  },
]
