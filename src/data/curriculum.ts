import type {
  BagMilestone,
  CarryBenchmark,
  HalfSetClub,
  LondonVenue,
  Session,
  Stage,
  SundayBagOption,
} from '../types/curriculum';

const SESSIONS_2_3_TROUBLESHOOTING = [
  {
    miss: '"Chicken Wing" (Lead elbow pulling in and bending through impact)',
    cause: 'Body stopped rotating, and the arms are pulling inward to save the strike.',
    fix: '"Let your arms extend right out toward the target after you hit it—try to shake hands with the target."',
  },
  {
    miss: 'Over-swinging / Club dropping behind the head',
    cause: 'Great shoulder flexibility combined with bending the trail elbow too much at the top.',
    fix: '"Stop your hands when your chest stops turning. Keep the club in front of you like you\'re holding a waiter\'s tray."',
  },
  {
    miss: 'Falling back onto the trail foot at the finish',
    cause: 'Instinctively trying to "scoop" or help the ball up into the air.',
    fix: '"Let\'s do 3 Step-Through drills. Remember, the loft on the 8-iron lifts the ball—your only job is to finish on your front foot."',
  },
  {
    miss: 'Thin / Topped shots when moving off the tee to the mat',
    cause: 'Nervousness about hitting the hard mat causes her to pull her chest and arms up early.',
    fix: '"Ignore the ball—just focus on brushing the green fibres of the mat two inches in front of the ball."',
  },
];

const SESSIONS_4_5_TROUBLESHOOTING = [
  {
    miss: 'Low, skulled bullets with the Hybrid',
    cause: 'Trying to "scoop" the ball up because the longer shaft looks intimidating, or placing the ball too far back in the stance.',
    fix: '"Check your ball position is slightly forward of middle, and trust the flat bottom of the club to slide right under the ball."',
  },
  {
    miss: '"Sky-marks" / Pop-ups (Ball goes straight up off the top of the Driver)',
    cause: 'Swinging steeply down on the driver like an iron instead of sweeping up, or teeing the ball too high with weight leaning forward.',
    fix: '"Tilt your shoulders slightly back behind the ball at setup, and imagine launching the ball over a tall tree in front of you."',
  },
  {
    miss: 'Big Banana Slice right with the Driver',
    cause: 'Coming over the top with the shoulders and leaving the big clubface wide open at impact.',
    fix: '"Keep your back facing the target a split-second longer as you start down, and let your forearms roll over to shake hands with the target."',
  },
  {
    miss: 'Losing balance / Stepping backwards after hitting Driver',
    cause: 'Swinging too hard with the arms while the lower body stays flat-footed.',
    fix: '"Drop your swing speed to a smooth 7 out of 10, and make sure your belt buckle finishes pointing straight down the fairway."',
  },
];

export const STAGES: Stage[] = [
  {
    id: 'stage-1',
    number: 1,
    title: 'Green-to-Fringe',
    subtitle: 'Putting pace, lofted chipping, and G.A.S.P. half-swing foundation',
    sessions: [
      {
        id: 'session-1',
        number: 1,
        title: 'Green-to-Fringe',
        subtitle: 'Putting, Chipping & Half-Swing Pitching',
        duration: '45–60 Mins',
        equipment: ['Putter', '8-Iron', '9-Iron / PW', '4 Tees', '3 Balls'],
        goldenRule:
          'Only give one swing thought at a time. Celebrate clean contact over where the ball goes.',
        parts: [
          {
            id: 's1-part-1',
            title: 'Part 1: Putting – Distance & Pace',
            duration: '15 Mins',
            goal: 'Teach pendulum motion and speed control before worrying about aim.',
            oneCue: '"Rock the triangle."',
            oneCueDetail:
              'Shoulders and arms form a triangle; rock it back and through with zero wrist movement.',
            items: [
              {
                id: 's1-p1-cp-eyes',
                kind: 'checkpoint',
                title: 'Eyes Directly Over the Ball',
                summary:
                  'Drop a ball from the bridge of her nose; it should land on the ball on the turf.',
              },
              {
                id: 's1-p1-cp-stance',
                kind: 'checkpoint',
                title: 'Stance & Balance',
                summary: 'Feet shoulder-width apart, weight 50/50.',
              },
              {
                id: 's1-p1-cp-grip',
                kind: 'checkpoint',
                title: 'Putter Grip',
                summary: 'Thumbs pointed straight down the flat front of the grip.',
              },
              {
                id: 's1-p1-drill-ladder',
                kind: 'drill',
                title: 'The Fringe Ladder (Pace)',
                summary:
                  'Ignore the holes. Putt 3 balls toward the fringe of the green from 15 feet away.',
                details: [
                  'Roll the 1st ball to the fringe.',
                  'Roll the 2nd ball past the first.',
                  'Stop the 3rd ball right on the collar.',
                ],
              },
              {
                id: 's1-p1-game-gate',
                kind: 'game',
                title: 'The 3-Foot Gate (Direction)',
                summary:
                  'Place two tees just wider than the putter head about 3 feet from the hole.',
                targetScore: '5 putts in a row without touching tees',
              },
            ],
          },
          {
            id: 's1-part-2',
            title: 'Part 2: Chipping – The "Putt with Loft"',
            duration: '15 Mins',
            goal: 'Eliminate the urge to "scoop" the ball into the air by using an 8-iron like a putter.',
            oneCue: '"Brush the grass, let the loft do the work."',
            oneCueDetail: 'Same triangle rocking motion as the putter; no wrist flicking.',
            items: [
              {
                id: 's1-p2-cp-ball',
                kind: 'checkpoint',
                title: 'Ball Position',
                summary: 'Middle of the stance.',
              },
              {
                id: 's1-p2-cp-feet',
                kind: 'checkpoint',
                title: 'Narrow Stance',
                summary: 'Feet only one clubhead width apart.',
              },
              {
                id: 's1-p2-cp-weight',
                kind: 'checkpoint',
                title: 'Front-Foot Weight',
                summary: '60% on the front foot—and keep it there the whole time.',
              },
              {
                id: 's1-p2-cp-hands',
                kind: 'checkpoint',
                title: 'Choke Down Hands',
                summary: 'Choke down to the bottom of the grip for better control.',
              },
              {
                id: 's1-p2-drill-brush',
                kind: 'drill',
                title: 'The Two-Tee Brush',
                summary:
                  'Place two tees in the grass about 2 inches apart (no ball).',
                details: [
                  'Make 3 swings just clipping the tops of the tees to feel where the bottom of the swing is.',
                ],
              },
              {
                id: 's1-p2-game-par18',
                kind: 'game',
                title: 'Par 18 Up & Down',
                summary:
                  'Pick 3 different spots just off the fringe (easy, medium, slightly longer). Chip onto the green and putt out.',
                details: ['Par for each ball is 3 (1 chip + 2 putts).'],
                targetScore: 'Beat total score of 9 across 3 balls',
              },
            ],
          },
          {
            id: 's1-part-3',
            title: 'Part 3: Pitching – The Half-Swing',
            duration: '15–20 Mins',
            goal: 'Move to a bay (or practice area) to introduce body rotation and solid strike using a low tee.',
            oneCue:
              '"Turn your chest back to 9 o\'clock, and turn through to finish with your belt buckle facing the target."',
            items: [
              {
                id: 's1-p3-cp-grip',
                kind: 'checkpoint',
                title: 'G.A.S.P. — Grip',
                summary:
                  'Hold the club in the fingers (along the base knuckles), not the palm. Top thumb slightly to the trail side; bottom hand covers the top thumb like a hotdog in a bun.',
              },
              {
                id: 's1-p3-cp-aim',
                kind: 'checkpoint',
                title: 'G.A.S.P. — Aim',
                summary:
                  'Clubface points at the target first, then set the feet parallel (like railway tracks).',
              },
              {
                id: 's1-p3-cp-stance',
                kind: 'checkpoint',
                title: 'G.A.S.P. — Stance',
                summary: 'Shoulder-width apart for stability.',
              },
              {
                id: 's1-p3-cp-posture',
                kind: 'checkpoint',
                title: 'G.A.S.P. — Posture',
                summary:
                  'Bow from the hips (stick the bum out slightly), slight knee flex, arms hanging naturally straight down outside the chest.',
              },
              {
                id: 's1-p3-drill-sweeps',
                kind: 'drill',
                title: 'Tee-Peg Sweeps',
                summary:
                  'Tee every single ball up ~0.5–1cm off the mat using a rubber tee or wooden peg.',
                details: [
                  'Take half-swings (hands waist-high to waist-high).',
                  'Focus purely on clipping the ball and tee cleanly without hitting the heavy mat behind it.',
                ],
              },
              {
                id: 's1-p3-game-airborne',
                kind: 'game',
                title: '10-Ball Airborne Challenge',
                summary: 'Hit 10 balls on low tees with a 9-Iron or Pitching Wedge.',
                details: [
                  '1 Point: Ball gets airborne.',
                  '2 Points: Ball gets airborne AND holds balanced finish (weight on front foot, back toe tapped up) for 3 full seconds.',
                ],
                targetScore: 'Target Score to Beat: 12 points',
              },
            ],
          },
        ],
        troubleshootingTitle: 'Quick Troubleshooting Cheat Sheet (Session 1)',
        troubleshooting: [
          {
            miss: 'Topping the ball (hitting the top half, rolling along the ground)',
            cause: 'Instinctively pulling the arms up / standing up to try and lift the ball into the air.',
            fix: '"Keep your chest pointing down at the tee until after the ball is gone. Try to brush the mat right under the tee."',
          },
          {
            miss: 'Hitting fat (chunking the ground behind the ball)',
            cause: 'Weight staying on the back foot during the downswing.',
            fix: '"Finish with 90% of your weight on your front foot so you could easily tap your back toe on the ground."',
          },
          {
            miss: 'Ball shooting way right (for a right-handed golfer)',
            cause: 'Grip is in the palm or clubface is wide open at impact; body stopped turning.',
            fix: '"Point the logo on the back of your glove toward the target as you swing through."',
          },
          {
            miss: 'Arms bending/collapsing on the backswing',
            cause: 'Lifting the arms without turning the shoulders, or gripping at 10/10 tension.',
            fix: '"Keep your hands wide away from your chest—like you\'re handing someone a heavy tray to your side."',
          },
        ],
      },
    ],
  },
  {
    id: 'stage-2',
    number: 2,
    title: 'The Range Sessions',
    subtitle: 'Wrist hinge "L-to-L" speed, weight transfer, and full iron swing',
    sessions: [
      {
        id: 'session-2',
        number: 2,
        title: 'Wrist Hinge & "L-to-L" Connection',
        subtitle: 'Adding effortless clubhead speed to the body turn',
        duration: '45 Mins (40–50 balls max)',
        equipment: ['9-Iron', '8-Iron', 'Low Rubber Tee', 'Alignment Stick (or spare club)'],
        goldenRule:
          'Keep every ball on a low tee until she hits 7 out of 10 cleanly in the air. Never rush to hit off the flat mat.',
        parts: [
          {
            id: 's2-part-1',
            title: 'Wrist Hinge & "L-to-L" Connection',
            duration: '45 Mins',
            goal: 'Add effortless clubhead speed to the body turn from Session 1 by introducing natural wrist hinge.',
            oneCue: '"Thumbs up to 9 o\'clock, thumbs up to 3 o\'clock."',
            oneCueDetail:
              'As the chest turns back until hands are waist-high, hinge the wrists so the club shaft points straight up, forming a capital letter L between the lead arm and the club. Swing through to a matching L on the follow-through.',
            items: [
              {
                id: 's2-cp-grip',
                kind: 'checkpoint',
                title: 'G.A.S.P. Review — Grip in Fingers',
                summary:
                  'Club strictly in the fingers (allows wrists to hinge naturally—if it is in the palm, the wrists lock up).',
              },
              {
                id: 's2-cp-ball',
                kind: 'checkpoint',
                title: 'G.A.S.P. Review — Ball Position',
                summary:
                  'Dead centre between the feet (place a spare club on the ground between her heels pointing at the ball for visual reference).',
              },
              {
                id: 's2-cp-stance',
                kind: 'checkpoint',
                title: 'G.A.S.P. Review — Stance & Posture',
                summary:
                  'Shoulder-width stance, bow from the hips, arms hanging softly outside the chest.',
              },
              {
                id: 's2-drill-splithand',
                kind: 'drill',
                title: 'The Split-Hand Hinge',
                summary:
                  'Take normal grip, then slide the bottom (trail) hand down the shaft about 4 inches so hands are separated.',
                details: [
                  'Make 3 slow practice swings from waist-to-waist.',
                  'Separating the hands automatically forces the wrists to hinge properly on the way back and re-hinge on the way through without thinking about mechanics.',
                ],
              },
              {
                id: 's2-game-40yard',
                kind: 'game',
                title: 'The 40-Yard Landing Zone',
                summary:
                  'Pick a target flag or marker on the range around 40–50 yards away (10 balls on a low tee).',
                details: [
                  '1 Point: Clean contact (ball gets airborne).',
                  '2 Points: Lands within a 15-yard wide circle of the target.',
                  'Bonus Point: Finishes in the "3 o\'clock L" position with belt buckle facing the target.',
                ],
                targetScore: '10 balls on low tee',
              },
            ],
          },
        ],
        troubleshootingTitle: 'Quick Troubleshooting Cheat Sheet (Sessions 2 & 3)',
        troubleshooting: SESSIONS_2_3_TROUBLESHOOTING,
      },
      {
        id: 'session-3',
        number: 3,
        title: 'Weight Transfer & The Full Iron Swing',
        subtitle: 'Full turn, forward pressure shift, and tee-to-turf progression',
        duration: '45 Mins (40–50 balls max)',
        equipment: ['9-Iron', '8-Iron', 'Low Rubber Tee', 'Alignment Stick (or spare club)'],
        goldenRule:
          'Keep every ball on a low tee until she hits 7 out of 10 cleanly in the air. Never rush to hit off the flat mat.',
        parts: [
          {
            id: 's3-part-1',
            title: 'Weight Transfer & The Full Iron Swing',
            duration: '45 Mins',
            goal: 'Blend the "L-to-L" swing into a full turn while mastering the shift onto the lead foot so she can eventually hit off the turf.',
            oneCue: '"Turn your back to the target, then pose for the camera."',
            oneCueDetail:
              'Full shoulder turn on the way back; full rotation through to a balanced finish where the chest and belt buckle face the target, trail heel is completely vertical, and the club rests over the lead shoulder.',
            items: [
              {
                id: 's3-cp-stance',
                kind: 'checkpoint',
                title: 'Wider Stance Base',
                summary: 'Slightly wider than shoulder-width to create a stable base for a full turn.',
              },
              {
                id: 's3-cp-pressure',
                kind: 'checkpoint',
                title: 'Grip Pressure 5/10',
                summary: 'Keep the forearms soft so the club can swing freely.',
              },
              {
                id: 's3-cp-weight',
                kind: 'checkpoint',
                title: '50/50 Balance at Address',
                summary: '50/50 balanced between the balls of the feet at address.',
              },
              {
                id: 's3-drill-stepthrough',
                kind: 'drill',
                title: 'Drill 1 — The Step-Through Drill (Weight Transfer Cure)',
                summary:
                  'Set a ball on a low tee, take normal address, then step the front (lead) foot back so feet are touching.',
                details: [
                  'As she starts her backswing, step the lead foot forward into its normal stance and swing through.',
                  'Makes hanging back physically impossible and teaches shifting pressure forward before the club reaches the ball.',
                ],
              },
              {
                id: 's3-drill-whoosh',
                kind: 'drill',
                title: 'Drill 2 — The "Whoosh" Drill (Speed at the Bottom)',
                summary:
                  'Flip the 8-iron upside down so she holds the metal clubhead end (gripping the shaft just above the hosel).',
                details: [
                  'Make 3 full swings trying to make the loudest "WHOOSH" sound possible—not at the top, and not behind the ball, but just in front of where the ball would be.',
                ],
              },
              {
                id: 's3-game-ladder',
                kind: 'game',
                title: 'The Tee-to-Turf Ladder',
                summary: 'Start with 3 balls on a low rubber tee.',
                details: [
                  'Hit 2 balls in a row cleanly into the air AND hold the balanced "camera pose" finish for 3 seconds -> next ball goes directly on the mat (no tee).',
                  'If she tops or chunks the mat shot -> next ball goes right back on the low tee to reset confidence.',
                ],
                targetScore: '2 clean tee shots -> 1 mat shot',
              },
            ],
          },
        ],
        troubleshootingTitle: 'Quick Troubleshooting Cheat Sheet (Sessions 2 & 3)',
        troubleshooting: SESSIONS_2_3_TROUBLESHOOTING,
      },
    ],
  },
  {
    id: 'stage-3',
    number: 3,
    title: 'Turf, Hybrids & Driver',
    subtitle: 'Low-point control off the mat, forgiving hybrids, and Driver setup',
    sessions: [
      {
        id: 'session-4',
        number: 4,
        title: 'Turf Interaction & The Hybrid',
        subtitle: 'Controlling low point on the mat and sweeping the Hybrid / 7-Wood',
        duration: '45 Mins (40–50 balls max)',
        equipment: ['8-Iron', 'Hybrid (5H/6H) or 7-Wood', 'Low Tees', 'Small Towel / Cardboard'],
        goldenRule:
          'Keep the swing thought identical across irons and hybrids—only the ball position and distance from the ball change.',
        parts: [
          {
            id: 's4-part-a',
            title: 'Part A: Iron Low-Point Control',
            duration: '20 Mins',
            goal: 'Master hitting off the flat mat by controlling the bottom of the swing arc.',
            oneCue: '"Ball first, then brush the mat."',
            items: [
              {
                id: 's4-pa-cp-setup',
                kind: 'checkpoint',
                title: 'Iron Setup Checkpoints',
                summary:
                  'Ball dead centre, weight 50/50 at address, hands slightly ahead of the ball (shaft leaning fractionally toward the target).',
              },
              {
                id: 's4-pa-drill-towel',
                kind: 'drill',
                title: 'The Towel Behind the Ball (Chunk Prevention)',
                summary:
                  'Lay a flat microfibre towel (or single sheet of paper/cardboard) on the mat about 4 inches behind the ball.',
                details: [
                  'Hit the ball cleanly without catching the towel on the way down.',
                  'Visually forces weight shift forward and moves the bottom of the swing arc to the target side of the ball.',
                ],
              },
            ],
          },
          {
            id: 's4-part-b',
            title: 'Part B: Introducing the Hybrid / 7-Wood',
            duration: '25 Mins',
            goal: 'Introduce the easiest long club in the bag—wide, heavy sole built to glide across the turf without digging.',
            oneCue: '"Sweep it off the carpet with a smooth rhythm."',
            oneCueDetail:
              'No need to hit down hard; let the wide sole glide along the mat and pop the ball up.',
            items: [
              {
                id: 's4-pb-cp-ball',
                kind: 'checkpoint',
                title: 'Setup Adjustment 1 — Ball Position',
                summary:
                  'Move the ball 1 to 2 balls forward of centre (roughly inline with the logo on the left side of her chest).',
              },
              {
                id: 's4-pb-cp-distance',
                kind: 'checkpoint',
                title: 'Setup Adjustment 2 — Distance from Ball',
                summary:
                  'Stand about 2 inches further back from the ball to accommodate the longer shaft.',
              },
              {
                id: 's4-pb-game-alt',
                kind: 'game',
                title: 'The "Alternating Club" 10-Ball Challenge',
                summary:
                  'Hit 1 shot with the 8-Iron off the mat, then 1 shot with the Hybrid (either off the mat or a tiny 0.5cm tee).',
                details: [
                  '1 Point: Any shot that gets airborne and travels straight.',
                  '2 Points: Holds balanced finish for 3 seconds on both clubs back-to-back.',
                ],
                targetScore: '10 alternating balls',
              },
            ],
          },
        ],
        troubleshootingTitle: 'Quick Troubleshooting Cheat Sheet (Sessions 4 & 5)',
        troubleshooting: SESSIONS_4_5_TROUBLESHOOTING,
      },
      {
        id: 'session-5',
        number: 5,
        title: 'Tee Box Confidence – The Driver',
        subtitle: 'Reverse K setup, upward sweep, and 70% tempo control',
        duration: '45 Mins (40–50 balls max)',
        equipment: ['High-Lofted Driver (12°–14°)', 'High Tees'],
        goldenRule:
          'Keep the swing thought identical across irons and hybrids—only the ball position and distance from the ball change. Smooth 50–70% centred strikes beat a 110% swipe.',
        parts: [
          {
            id: 's5-part-1',
            title: 'The "Reverse K" Driver Setup & Sweep',
            duration: '45 Mins',
            goal: 'Teach the specific setup differences required to hit up on the ball off a high tee without swinging harder or losing balance.',
            oneCue: '"Sweep the ball off the top of the peg and finish tall."',
            items: [
              {
                id: 's5-cp-tee',
                kind: 'checkpoint',
                title: 'Tee Height',
                summary:
                  'Half of the golf ball should sit above the top edge of the driver crown when the club is grounded.',
              },
              {
                id: 's5-cp-ball',
                kind: 'checkpoint',
                title: 'Ball Position',
                summary: 'Way forward—directly inline with the inside of the lead heel.',
              },
              {
                id: 's5-cp-stance',
                kind: 'checkpoint',
                title: 'Stance Width',
                summary: 'Outside shoulder-width (widest, most athletic stance).',
              },
              {
                id: 's5-cp-tilt',
                kind: 'checkpoint',
                title: 'Spine Tilt (Crucial)',
                summary:
                  'Set up normally, then slide trail hand down the side of the trail thigh by 2 inches. This tilts upper body slightly away from the target, putting 60% weight on the back foot at address to launch upwards.',
              },
              {
                id: 's5-drill-hightee',
                kind: 'drill',
                title: 'Drill 1 — The High-Tee Sweep (No Ball)',
                summary:
                  'Place the highest rubber tee in the mat (or stick a wooden tee in the top of the rubber tee).',
                details: [
                  'Make 3 full swings focusing solely on clipping the top centimetre of the tee while keeping balance.',
                  'If missing the tee entirely or hitting the mat behind it, adjust spine tilt and balance before adding a ball.',
                ],
              },
              {
                id: 's5-drill-tempo',
                kind: 'drill',
                title: 'Drill 2 — The 70% Tempo Finder',
                summary:
                  'Hit 3 drives swinging at what feels like 50% speed, focusing purely on hitting the centre of the clubface.',
                details: [
                  'Immediately proves that a smooth, centred strike goes further than a violent, off-centre 110% swipe.',
                ],
              },
              {
                id: 's5-game-fairway',
                kind: 'game',
                title: '"Fairway Finder" Corridor',
                summary:
                  'Pick two targets on the range about 40 yards apart to form a generous virtual "fairway" (10 drives).',
                details: [
                  '1 Point: Lands inside the fairway corridor.',
                  '2 Points: Lands in the fairway AND travels past the 100-yard marker in the air or rolling.',
                ],
                targetScore: 'Target Score to Beat: 10 points',
              },
            ],
          },
        ],
        troubleshootingTitle: 'Quick Troubleshooting Cheat Sheet (Sessions 4 & 5)',
        troubleshooting: SESSIONS_4_5_TROUBLESHOOTING,
      },
    ],
  },
  {
    id: 'stage-4',
    number: 4,
    title: 'Course Transition',
    subtitle: '4-club bag roles, 15-second pre-shot routine, scramble rules & etiquette',
    sessions: [
      {
        id: 'session-6',
        number: 6,
        title: 'Course Transition',
        subtitle: 'Par-3 Course or Indoor Simulator First Round',
        duration: '60–90 Mins (3 to 6 Holes)',
        equipment: [
          'Driver / Hybrid (Tee-Box)',
          '8-Iron (Advancing)',
          'PW / SW (Green-Finder)',
          'Putter (Finisher)',
          'Pocketful of Tees & Balls',
        ],
        goldenRule:
          'Zero swing mechanics on the course. Today is purely about target alignment, pace of play, and having fun. If she hits a bad shot, blame the lie or the wind and tee up another one.',
        parts: [
          {
            id: 's6-part-1',
            title: 'Part 1: The "4-Club Bag" Setup',
            goal: 'Eliminate decision fatigue so she never stands over the ball wondering what club to pull.',
            items: [
              {
                id: 's6-p1-tee',
                kind: 'checkpoint',
                title: '1. The Tee-Box Club (Hybrid or High-Lofted Wood / Driver)',
                summary: 'For the start of any hole over 110 yards.',
              },
              {
                id: 's6-p1-adv',
                kind: 'checkpoint',
                title: '2. The Advancing Club (8-Iron)',
                summary: 'For any full shot from the fairway/rough between 50 and 100 yards.',
              },
              {
                id: 's6-p1-green',
                kind: 'checkpoint',
                title: '3. The Green-Finder (PW or 9-Iron)',
                summary: 'For chips and half-swing pitches inside 40 yards.',
              },
              {
                id: 's6-p1-putter',
                kind: 'checkpoint',
                title: '4. The Finisher (Putter)',
                summary: 'Anytime the ball is on the green or the short fringe just off it.',
              },
            ],
          },
          {
            id: 's6-part-2',
            title: 'Part 2: The 15-Second Pre-Shot Routine',
            goal: 'Replace "freezing over the ball" with a fast, repeatable habit that solves aim and tension.',
            oneCue:
              '"Pick a spot 1 foot ahead of the ball, aim the clubface there, step in, and swing within 5 seconds."',
            items: [
              {
                id: 's6-p2-think',
                kind: 'drill',
                title: 'Step 1 — The Think Box (2 Steps Directly Behind the Ball)',
                summary:
                  'Pick a distant target, then pick an Intermediate Target (broken tee, discoloured grass, or divot) just 1 foot in front of the ball on that exact line.',
                details: [
                  'It is 10x easier to aim a clubface at a leaf 1 foot away than a flag 100 yards away.',
                  'Take ONE smooth practice swing focusing strictly on brushing the grass.',
                ],
              },
              {
                id: 's6-p2-play',
                kind: 'drill',
                title: 'Step 2 — The Play Box (Walk In and Hit Within 5 Seconds)',
                summary:
                  'Aim the clubface at the leaf 1 foot in front of the ball first, set feet parallel, take one look at the flag, and swing immediately.',
                details: ['No second practice swings once beside the ball.'],
              },
            ],
          },
          {
            id: 's6-part-3',
            title: 'Part 3: Low-Pressure Course Rules ("Texas Scramble")',
            goal: 'Remove all fear of holding people up or losing balls by playing as a two-person team.',
            items: [
              {
                id: 's6-p3-r1',
                kind: 'rule',
                title: 'Rule 1 — Two-Person Scramble',
                summary:
                  'Both hit from the tee. Pick the best shot of the two, and both play your next shot from that exact spot (within one club-length).',
                details: [
                  'Zero walk of shame: if she tops a tee shot 15 yards into the rough, pick it up, walk to your ball, and get a fresh 8-iron swing.',
                ],
              },
              {
                id: 's6-p3-r2',
                kind: 'rule',
                title: 'Rule 2 — The "Minimum 2 Drives" Guarantee',
                summary:
                  'Across 6 holes, you MUST use at least 2 of her tee shots and 2 of her approach/chip shots so she feels she is contributing to the team score.',
              },
              {
                id: 's6-p3-r3',
                kind: 'rule',
                title: 'Rule 3 — Always Tee It Up on the Fairway',
                summary:
                  'For her first 3 rounds on real grass, place her ball on a tiny peg (or fluff it on top of a tuft of grass) for every fairway and rough shot.',
              },
              {
                id: 's6-p3-r4',
                kind: 'rule',
                title: 'Rule 4 — "Two-Putt Gimme" & Double-Par Cap',
                summary:
                  'Anything inside the length of a standard putter grip (~2.5 feet) is an automatic gimme. Maximum score on any hole is double par (6 on a Par-3).',
              },
            ],
          },
          {
            id: 's6-part-4',
            title: 'Part 4: 4 Unwritten Etiquette Cues to Share Early',
            goal: 'Sharing these quietly on Hole 1 removes 90% of beginner self-consciousness.',
            items: [
              {
                id: 's6-p4-e1',
                kind: 'etiquette',
                title: '1. Where to Stand',
                summary:
                  'Stand either directly facing the person hitting (looking at their chest) or behind their back line—never directly behind their swing path.',
              },
              {
                id: 's6-p4-e2',
                kind: 'etiquette',
                title: '2. Bag Placement at the Green',
                summary:
                  'Before walking onto the putting green, spot the next tee box and leave bags on that side of the green so you never walk back across players behind you.',
              },
              {
                id: 's6-p4-e3',
                kind: 'etiquette',
                title: '3. "Ready Golf" over Honour',
                summary:
                  'Nobody cares whose ball is furthest from the hole until you are on the putting green. If you are at your ball and safe to hit, go ahead and hit.',
              },
              {
                id: 's6-p4-e4',
                kind: 'etiquette',
                title: '4. Shadow & Line Awareness',
                summary:
                  'On the green, avoid stepping directly on the imaginary line between your playing partner\'s ball and the hole.',
              },
            ],
          },
        ],
        troubleshootingTitle: "On-Course Coach's Rescue Kit",
        troubleshooting: [
          {
            miss: 'Hits 2 topped shots in a row and starts tensing up',
            cause: 'Frustration, rushing the next swing out of embarrassment.',
            fix: 'Quietly drop a ball onto a low tee in the grass: "Forget the last one—just give me a smooth half-swing 9-to-3 and hold your finish for me."',
          },
          {
            miss: 'Aiming 30 yards to the right of the green (alignment illusion)',
            cause: 'Thinks she is aiming straight at the flag.',
            fix: 'Lay a club along her toe line from behind so she sees where her feet point, and remind her to aim the clubface at a leaf 1 foot in front of the ball first.',
          },
          {
            miss: 'Leaves a bunker or heavy rough between her and the pin',
            cause: 'Panic about how to get over a hazard.',
            fix: 'Move the ball 5 yards to the side with a flat, clear view: "No bunkers in Session 6—let\'s play from a flat lie where you can roll it on with your 8-iron."',
          },
          {
            miss: 'Starts apologising after every mishit ("Sorry, I\'m terrible at this")',
            cause: 'Anxiety that she is ruining your round or slowing things down.',
            fix: '"Are you kidding? Your tempo on that swing was awesome, and we\'re ahead of pace. Pick it up and let\'s go hit from my ball."',
          },
        ],
      },
    ],
  },
];

export const ALL_SESSIONS: Session[] = STAGES.flatMap((stage) => stage.sessions);

export function getSessionItemIds(session: Session): string[] {
  return session.parts.flatMap((part) => part.items.map((item) => item.id));
}

export function getStageItemIds(stage: Stage): string[] {
  return stage.sessions.flatMap(getSessionItemIds);
}

export const ALL_TRACKABLE_ITEM_IDS: string[] = ALL_SESSIONS.flatMap(getSessionItemIds);

export const CARRY_BENCHMARKS: CarryBenchmark[] = [
  {
    club: 'Driver',
    loft: '12°–14°',
    beginnerCarry: '110–130 yds',
    beginnerNote: 'Often rolls out to 140–150 yds on a firm fairway',
    intermediateCarry: '160–190 yds',
    intermediateNote: 'Upward angle of attack; often rolls past 200 yds in summer',
  },
  {
    club: '5-Hybrid',
    loft: '23°–25°',
    beginnerCarry: '90–110 yds',
    beginnerNote: 'Reliable advancing club that glides over the turf',
    intermediateCarry: '130–150 yds',
    intermediateNote: 'Transitions into a weapon for long par-4s & par-5 layups',
  },
  {
    club: '8-Iron',
    loft: '33°',
    beginnerCarry: '60–80 yds',
    beginnerNote: 'Anything past 50 yds in the air is a win early on',
    intermediateCarry: '100–120 yds',
    intermediateNote: 'Crossing 100 yds in the air marks graduation to intermediate',
  },
  {
    club: 'Pitching Wedge',
    loft: '44°–48°',
    beginnerCarry: '40–60 yds',
    beginnerNote: 'Full swings just outside chipping range',
    intermediateCarry: '80–95 yds',
    intermediateNote: 'Precise full-swing scoring club for hitting greens',
  },
  {
    club: 'Sand Wedge',
    loft: '54°–56°',
    beginnerCarry: '20–40 yds',
    beginnerNote: 'High loft strictly for greenside work & short pitches',
    intermediateCarry: '60–75 yds',
    intermediateNote: 'Controlled full-swing wedge range',
  },
];

export const BAG_UNLOCK_MILESTONES: BagMilestone[] = [
  {
    id: 'bag-starter-3',
    club: 'Bare Minimum Starter Trio',
    loft: 'Putter · 8-Iron (33°–38°) · 5-Hybrid (23°–25°)',
    trigger: 'Sessions 1–4 Range Foundation',
    details: 'Covers putting, chipping, half/full iron swings, and advancing turf shots without bag clutter.',
  },
  {
    id: 'bag-pw',
    club: 'Unpack Pitching Wedge (PW)',
    loft: '~43°–45°',
    trigger: 'Right before first Par-3 course or simulator scramble (Session 6)',
    details:
      'Bridges the 21° gap between Sand Wedge (54°) and 8-Iron (33°) for 40–50 yd pitches and fringe bump-and-runs.',
  },
  {
    id: 'bag-9i',
    club: 'Unpack 9-Iron',
    loft: '~38°–39°',
    trigger: 'When 8-Iron consistently carries 75–80 yards in the air',
    details: 'Gives a comfortable full swing for 60–65 yard approach shots instead of delicate half-swing 8-irons.',
  },
  {
    id: 'bag-7i',
    club: 'Unpack 7-Iron',
    loft: '29°',
    trigger: 'When 8-Iron consistently carries 100 yards in the air',
    details: 'At 100-yard 8-iron speed, the 7-iron launches properly and carries ~110–115 yards toward the 5-hybrid.',
  },
  {
    id: 'bag-6i',
    club: 'Unpack 6-Iron',
    loft: '26°',
    trigger: 'When 7-Iron carries 115+ yards AND 5-Hybrid reaches 135+ yards',
    details: 'Leave it in the closet until a 6-iron can carry at least 125 yards—26° requires real compression.',
  },
];

export const ALL_MILESTONE_IDS: string[] = BAG_UNLOCK_MILESTONES.map((m) => m.id);

export const HALF_SET_BLUEPRINT: HalfSetClub[] = [
  {
    slot: '1. Tee Club',
    club: 'High-Loft Driver or 5-Wood',
    loft: '12°–14° (Driver) · 18°–20° (5W)',
    why: 'A 10.5° driver drops out of the sky at lower speeds; 12°–14° keeps the ball airborne and finds fairways.',
    models: ['Ping G Le / G Le2', 'Callaway Reva / Big Bertha', 'Cobra AIR-X / F-Max', 'TaylorMade Kalea'],
  },
  {
    slot: '2. Fairway',
    club: '5-Hybrid or 6-Hybrid',
    loft: '23°–28° (23°–25° to match 33° 8i)',
    why: 'Most important club in the bag. Wide sole glides over turf and replaces hard-to-hit 5/6/7-irons.',
    models: ['Callaway Rogue ST MAX 23° (Tensei Blue 55 / Cypher)', 'Callaway Big Bertha / Rogue', 'Ping G Le / G400', 'TaylorMade Sim Max / Kalea'],
  },
  {
    slot: '3. Mid-Iron',
    club: '8-Iron',
    loft: '33°–38°',
    why: 'Primary learning workhorse—plenty of loft to launch off mats with a short shaft for strike confidence.',
    models: ['Callaway Big Bertha / X-Series', 'Ping Faith / Rhapsody / G Le', 'Cleveland Launcher XL Halo'],
  },
  {
    slot: '4. Short Game',
    club: 'Sand Wedge (SW) or Pitching Wedge (PW)',
    loft: '48°–56°',
    why: 'Look for a wide-soled cavity-back wedge (avoid sharp blades) so the clubhead does not dig into damp turf.',
    models: ['Cleveland CBX / Smart Sole', 'Callaway Mack Daddy CB', 'Matching SW from SGI iron set'],
  },
  {
    slot: '5. Green',
    club: 'High-MOI Mallet Putter',
    loft: 'Standard (32"–33" length)',
    why: 'Bold alignment lines make aiming obvious and high MOI prevents twisting on toe/heel strikes.',
    models: ['Odyssey 2-Ball / White Hot', 'Ping Fetch / Anser', 'Tommy Armour Impact'],
  },
];

export const SHAFT_AND_FIT_NOTES = [
  {
    title: "5'7\" Height & Shaft Flex: Standard A-Flex over +1\" L-Flex",
    body: "At 5'7\", standard women's clubs (built for 5'3\"–5'5\") are often too short. Standard men's length Senior (A-Flex, 55g–60g graphite) naturally adds ~1 inch without ruining swing weight—whereas extending a 45g L-flex by +1\" spikes swing weight by ~6 points and makes it whippy.",
  },
  {
    title: 'True Temper (Project X) Denali 50g 5.0',
    body: 'In Project X coding, 4.0 is Ladies and 5.0 is Senior (A-Flex). At ~52–55g and standard men\'s length, Denali Red (high-launch/high-spin) is ideal for getting the ball airborne, and Denali Blue (mid-launch) is also very playable. Avoid Denali Black.',
  },
  {
    title: 'Callaway Rogue ST MAX 23° 5-Hybrid + Tensei Blue 55',
    body: 'Oversized MAX profile with low/deep tungsten CG launches effortlessly. Tensei Blue 55 (55g mid-launch) balances the high-launching head. Setup tip: because it has slight draw bias and closed face angle, rest it flat on its sole without twisting it open.',
  },
  {
    title: 'Grips & Balls Quick Wins',
    body: 'Replace shiny, hard second-hand grips (~£8/club) so she does not strangle the club at 10/10 tension. Use low-compression soft balls (~35–50 compression) such as Callaway Supersoft or Srixon Soft Feel Lady.',
  },
];

export const SUNDAY_BAGS_UNDER_100: SundayBagOption[] = [
  {
    name: 'MacGregor VIP Deluxe 6.5" Sunday Stand Bag',
    price: '~£55',
    recommended: true,
    details: '6.5" 4-way top prevents grip tangling with 8 clubs, dual backpack strap, sturdy pop-out stand.',
  },
  {
    name: 'Ram Golf FX Pitch and Putt Sunday Stand Bag',
    price: '~£45',
    recommended: true,
    details: '3 lb bag with 4-way divided top, generous pockets including waterproof valuables pocket, pop-out legs.',
  },
  {
    name: 'Masters 5 Series Sunday Stand Bag',
    price: '~£50',
    details: '1.5 kg UK pro-shop staple with dual-carry strap and 3-way divider for driver, irons, and putter.',
  },
  {
    name: 'Longridge 5" Pitch and Putt Stand Bag',
    price: '~£35–£40',
    details: 'Ultra-light budget baseline with stand; best kept to 5–6 clubs because the 5" top is snug for 8 clubs.',
  },
];

export const LONDON_VENUES: LondonVenue[] = [
  {
    name: 'Dukes Meadows Golf, Tennis & Ski',
    category: 'par3',
    area: 'Chiswick, West London',
    summary: 'Gold-standard pay-and-play venue with a sporty, non-intimidating atmosphere—runs Sessions 1–6 in one place.',
    highlights: [
      'Floodlit 9-hole Par-3 course (60–135 yards)',
      '50-bay floodlit driving range + dedicated short-game & putting area',
      'Relaxed dress code: trainers and gym wear welcome',
    ],
  },
  {
    name: 'Aquarius Golf Club',
    category: 'par3',
    area: 'Honor Oak / East Dulwich',
    summary: 'Compact 9-hole urban course atop Beechcroft Reservoir with sweeping skyline views and short Par-3s/4s.',
    highlights: [
      'Flat layout with minimal climbs and practice nets/putting green',
      'Tip: Play strict Texas Scramble using your drives on narrower perimeter holes',
    ],
  },
  {
    name: 'Chingford Golf Course',
    category: 'par3',
    area: 'Epping Forest, North East London',
    summary: 'Historic scenic municipal pay-and-play course welcoming beginners in quiet weekday/afternoon slots.',
    highlights: [
      'Wide, forgiving parkland setting with café at the finish',
      'Great for casual 6- or 9-hole loops teeing up on fairway grass',
    ],
  },
  {
    name: 'The Golf Venue',
    category: 'range',
    area: 'West Wickham / Croydon',
    summary: 'Low-pressure South London facility geared toward learners and families.',
    highlights: [
      'Toptracer Range screens for Closest to the Pin / Points games (Sessions 2 & 3)',
      'Practice bunker, putting green, floodlit bays, and Automatic Power Tees',
    ],
  },
  {
    name: 'Greenwich Peninsula Golf Range — JUST GOLF',
    category: 'range',
    area: 'Next to the O2, North Greenwich',
    summary: 'Social entertainment vibe overlooking Canary Wharf—half the bays are complete beginners.',
    highlights: [
      'Heated carpeted bays with music, food & drink, Inrange radar arcade games (Bullseye)',
      'Short walk from North Greenwich (Jubilee line)',
    ],
  },
  {
    name: 'World of Golf London',
    category: 'range',
    area: 'New Malden (A3)',
    summary: 'One of the UK\'s best-equipped public practice centres built for bringing new golfers into the game.',
    highlights: [
      '60 floodlit Toptracer bays with targets starting at 25 yards (ideal for Session 2)',
      'Dedicated putting/chipping green and cheap individual ladies club hire',
    ],
  },
  {
    name: 'Chingford Golf Range',
    category: 'range',
    area: 'North East London',
    summary: 'Straightforward, quiet community driving range paired with the nearby municipal course.',
    highlights: [
      'Spacious bays without feeling watched',
      'Short-range flags for 40-yard landing zone games',
    ],
  },
  {
    name: 'Pitch Wharf',
    category: 'zero-anxiety',
    area: 'Canary Wharf',
    summary: 'Private TrackMan simulator booths—ideal zero-pressure option for Session 6 before real grass.',
    highlights: [
      'Total privacy with no golfers waiting behind you on a tee box',
      'Load flat Par-3 course, turn Auto-Putting on inside 10 ft, zero wind, pristine mats',
    ],
  },
  {
    name: 'Beckenham Place Park',
    category: 'zero-anxiety',
    area: 'South East London',
    summary: 'Open rewilded parkland meadows ideal for zero-cost Session 1 chipping with soft foam/airflow balls.',
    highlights: [
      'Pack 8-iron, wedge, and foam balls for stress-free G.A.S.P. & chipping practice',
      'Walk up to Homestead Courtyard café afterward',
    ],
  },
];
