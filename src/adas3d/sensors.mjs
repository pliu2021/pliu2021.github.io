// Display coordinate system: X = vehicle right, Y = up, -Z = forward.
// Locations and sensor count follow the owner's description. Geometry/coverage
// is illustrative: not calibration, field-of-view specifications or validation data.
export const sensors=[
 {id:'front-left-srr',type:'radar',p:[-.825,.67,-2.17],heading:-135,spread:90,reach:2.9},
 {id:'front-right-srr',type:'radar',p:[.825,.67,-2.17],heading:135,spread:90,reach:2.9},
 {id:'rear-left-srr',type:'radar',p:[-.825,.67,2.16],heading:-45,spread:90,reach:2.9},
 {id:'rear-right-srr',type:'radar',p:[.825,.67,2.16],heading:45,spread:90,reach:2.9},
 {id:'front-right-mrr',type:'radar',p:[.105,.83,-2.40],heading:180,spread:60,reach:5.2},
 {id:'front-wide',type:'camera',p:[-.046,1.51,-.66],heading:180,spread:105,reach:4.7},
 {id:'front-tele',type:'camera',p:[.046,1.51,-.66],heading:180,spread:34,reach:6.0},
 {id:'rear-wide',type:'camera',p:[0,1.48,1.77],heading:0,spread:105,reach:4.2},
 {id:'mirror-left-fisheye',type:'fisheye',p:[-1.10,1.145,-.82],heading:-90,spread:178,reach:2.35},
 {id:'mirror-right-fisheye',type:'fisheye',p:[1.10,1.145,-.82],heading:90,spread:178,reach:2.35},
 {id:'grille-fisheye',type:'fisheye',p:[0,.89,-2.41],heading:180,spread:178,reach:2.25},
 {id:'tailgate-fisheye',type:'fisheye',p:[0,.75,2.36],heading:0,spread:178,reach:2.25},
];
