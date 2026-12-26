// Pre-populated daily habits, vitamin stack, exercise library & Lyle McDonald periodization.
export const HABIT_TEMPLATE = [
  {
    "id": "teeth_am",
    "group": "AM",
    "kind": "habit",
    "name": "Brush Teeth (Morning)",
    "subtitle": "2 minutes",
    "optional": false
  },
  {
    "id": "vit_d3",
    "group": "AM",
    "kind": "pill",
    "name": "Vitamin D3",
    "dosage": "4000 IU",
    "method": "Oral (with fats)",
    "purpose": "Hormonal Foundation",
    "optional": false
  },
  {
    "id": "omega_3",
    "group": "AM",
    "kind": "pill",
    "name": "Omega 3",
    "dosage": "2g \u2013 3g",
    "method": "Oral",
    "purpose": "Heart Health / Lipid Repair",
    "optional": false
  },
  {
    "id": "b9_am",
    "group": "AM",
    "kind": "pill",
    "name": "Vitamin B9",
    "dosage": "400mg",
    "method": "Oral",
    "purpose": "Heart Health / Lipid Repair",
    "optional": false
  },
  {
    "id": "boron",
    "group": "AM",
    "kind": "pill",
    "name": "Boron",
    "dosage": "6mg \u2013 10mg",
    "method": "Oral",
    "purpose": "Free Testosterone Boost",
    "optional": false
  },
  {
    "id": "semax",
    "group": "AM",
    "kind": "pill",
    "name": "Semax",
    "dosage": "100\u2013300mcg",
    "method": "SubQ (3\u20135 turns)",
    "purpose": "Focus, Drive, Dopamine",
    "optional": true
  },
  {
    "id": "vidalista",
    "group": "PM",
    "kind": "pill",
    "name": "Vidalista (Tadalafil)",
    "dosage": "5mg",
    "method": "Oral",
    "purpose": "Blood Flow / HPTA Support",
    "optional": false
  },
  {
    "id": "ashwagandha",
    "group": "PM",
    "kind": "pill",
    "name": "Ashwagandha KSM-66",
    "dosage": "600mg",
    "method": "Oral",
    "purpose": "Cortisol Reduction",
    "optional": false
  },
  {
    "id": "zinc",
    "group": "PM",
    "kind": "pill",
    "name": "Zinc Picolinate",
    "dosage": "30mg",
    "method": "Oral",
    "purpose": "Sperm & Test Production",
    "optional": false
  },
  {
    "id": "magnesium",
    "group": "PM",
    "kind": "pill",
    "name": "Magnesium Bisglycinate",
    "dosage": "300mg",
    "method": "Oral",
    "purpose": "Sleep Quality / Recovery",
    "optional": false
  },
  {
    "id": "b9_pm",
    "group": "PM",
    "kind": "pill",
    "name": "Vitamin B9",
    "dosage": "400mg",
    "method": "Oral",
    "purpose": "Heart Health / Lipid Repair",
    "optional": false
  },
  {
    "id": "selank",
    "group": "PM",
    "kind": "pill",
    "name": "Selank",
    "dosage": "250\u2013500mcg",
    "method": "SubQ (5\u201310 turns)",
    "purpose": "Anxiety / Cortisol Control",
    "optional": true
  },
  {
    "id": "teeth_pm",
    "group": "PM",
    "kind": "habit",
    "name": "Brush Teeth (Night)",
    "subtitle": "2 minutes",
    "optional": false
  }
];

export const PERIODIZATION_WEEKS = {
  "1": {
    "week": 1,
    "phase": "Ramp-Up 1",
    "effort": "~85% weight \u00b7 Stop 3\u20134 reps before failure",
    "tip": "Easy run-up week. Focus on smooth form and momentum\u2014don't push near failure yet.",
    "setMode": "ramp1"
  },
  "2": {
    "week": 2,
    "phase": "Ramp-Up 2",
    "effort": "~92% weight \u00b7 Stop 2\u20133 reps before failure",
    "tip": "Step weights up slightly toward your best numbers while staying fresh.",
    "setMode": "ramp2"
  },
  "3": {
    "week": 3,
    "phase": "Overload 1",
    "effort": "100% working weight \u00b7 Stop 1\u20132 reps before failure",
    "tip": "Full working sets. When you hit the top of the rep range on all sets, add small weight next week.",
    "setMode": "work"
  },
  "4": {
    "week": 4,
    "phase": "Overload 2",
    "effort": "Beat Week 3 (+1 rep or +2.5 kg) \u00b7 1\u20132 reps shy of failure",
    "tip": "Aim for one extra rep or a tiny weight jump. Never grind ugly failure.",
    "setMode": "work"
  },
  "5": {
    "week": 5,
    "phase": "Overload 3",
    "effort": "Progressive push \u00b7 1\u20132 reps shy of failure",
    "tip": "Keep steady tension and full rest times between heavy sets.",
    "setMode": "work"
  },
  "6": {
    "week": 6,
    "phase": "Peak Overload",
    "effort": "Strongest week \u00b7 1 rep shy of failure",
    "tip": "Last hard week before recovery! Push clean PRs without sacrificing form.",
    "setMode": "peak"
  },
  "7": {
    "week": 7,
    "phase": "Deload Week",
    "effort": "~75% weight \u00b7 Easy recovery sets",
    "tip": "Cut sets to 2 easy sets so joints and muscles super-compensate for the next cycle.",
    "setMode": "deload"
  }
};

export const EXERCISE_CATALOG = {
  "Abs": [
    {
      "name": "Machine Crunch",
      "video": "https://youtu.be/GWeVF2aVk8g"
    },
    {
      "name": "Slant Board Sit-Up",
      "video": "https://youtu.be/JYiWXFIikW4"
    },
    {
      "name": "Reaching Sit-Up",
      "video": "https://youtu.be/ENaZCLrz8_c"
    },
    {
      "name": "V-Up",
      "video": "https://youtu.be/vz97voWk3jU"
    },
    {
      "name": "Modified Candlestick",
      "video": "https://youtu.be/sPIBL43Ds48"
    },
    {
      "name": "Hanging Knee Raise",
      "video": "https://youtu.be/dmwMfjPQIP8"
    },
    {
      "name": "Hanging Straight Leg Raise",
      "video": "https://youtu.be/5p-vP_XyNaA"
    },
    {
      "name": "Rope Cable Crunch",
      "video": ""
    }
  ],
  "Horizontal Back": [
    {
      "name": "Barbell Bent Over Row",
      "video": "https://youtu.be/o2qSVwxiFk4"
    },
    {
      "name": "Underhand EZ Bar Row",
      "video": "https://youtu.be/ROIrNQJBKZ0"
    },
    {
      "name": "Row to Chest",
      "video": "https://youtu.be/tRT-cLlXJZ0"
    },
    {
      "name": "1-Arm Dumbbell Row",
      "video": "https://youtu.be/Wdv_3ojsPhU"
    },
    {
      "name": "Chest Supported Row",
      "video": "https://youtu.be/4Idz7uwm3OU"
    },
    {
      "name": "Row Machine",
      "video": "https://youtu.be/J44yAQ_LXXU"
    },
    {
      "name": "2-Arm Dumbbell Row",
      "video": "https://youtu.be/o1yPuXatVRs"
    },
    {
      "name": "Cable Row",
      "video": "https://youtu.be/y47HOtqxZkg"
    },
    {
      "name": "Seated Row for Lats",
      "video": ""
    },
    {
      "name": "Meadows Row (One Arm)",
      "video": ""
    }
  ],
  "Rear Delts": [
    {
      "name": "Barbell Facepull",
      "video": "https://youtu.be/BvX7g1yr1pY"
    },
    {
      "name": "Dumbbell Facepull",
      "video": "https://youtu.be/d90AskSQcDc"
    },
    {
      "name": "Cable Facepull",
      "video": "https://youtu.be/Ana4dJbCvxE"
    },
    {
      "name": "Dumbbell Rear Lateral Raise",
      "video": "https://youtu.be/c32OxRaEhxM"
    }
  ],
  "Traps": [
    {
      "name": "Barbell Shrug",
      "video": "https://youtu.be/hR8aOS5LZjU"
    },
    {
      "name": "Barbell Bent Over Shrug",
      "video": "https://youtu.be/6DiJh6_jeoo"
    },
    {
      "name": "Dumbbell Shrug",
      "video": "https://youtu.be/z3yCDRGrQTM"
    },
    {
      "name": "Dumbbell Bent Over Shrug",
      "video": "https://youtu.be/S3NIBLmlKaU"
    }
  ],
  "Vertical Back": [
    {
      "name": "Overhand Pullup",
      "video": "https://youtu.be/NF4nbNsqreQ"
    },
    {
      "name": "Parallel Pullup",
      "video": "https://youtu.be/lFyDmuDjRts"
    },
    {
      "name": "Underhand Pullup",
      "video": "https://youtu.be/SmRa30Jci54"
    },
    {
      "name": "Wide Grip Pullup",
      "video": "https://youtu.be/HOWPPDueZY8"
    },
    {
      "name": "Assisted Overhand Pullup",
      "video": "https://youtu.be/ghHW6sETs-I"
    },
    {
      "name": "Assisted Parallel Pullup",
      "video": "https://youtu.be/UNo4yBbidG4"
    },
    {
      "name": "Assisted Underhand Pullup",
      "video": "https://youtu.be/2PC8eYTte5w"
    },
    {
      "name": "Normal Grip Pulldown",
      "video": "https://youtu.be/gQ179IUjMsQ"
    },
    {
      "name": "Parallel Pulldown",
      "video": "https://youtu.be/uMjeHo2_EwM"
    },
    {
      "name": "Underhand Pulldown",
      "video": "https://youtu.be/bxfHw1LvH24"
    },
    {
      "name": "Wide-Grip Pulldown",
      "video": "https://youtu.be/xyoFXl-k644"
    },
    {
      "name": "Narrow Grip Pulldown",
      "video": "https://youtu.be/QzjjwxZOVdE"
    }
  ],
  "Biceps": [
    {
      "name": "Barbell Curl",
      "video": "https://youtu.be/tYpquedo9e0"
    },
    {
      "name": "EZ Curl",
      "video": "https://youtu.be/MCjBeB844rU"
    },
    {
      "name": "Close Grip Barbell Curl",
      "video": "https://youtu.be/GztM7atVgd8"
    },
    {
      "name": "2-Arm Dumbbell Curl",
      "video": "https://youtu.be/yYB76DOBPsM"
    },
    {
      "name": "Cable Curl",
      "video": "https://youtu.be/nW7w5vG6IIc"
    },
    {
      "name": "Incline Dumbbell Curl",
      "video": "https://youtu.be/2jsTYbOkx1U"
    },
    {
      "name": "Dummbell Twist Curl",
      "video": "https://youtu.be/DcRJ3bLJuVw"
    },
    {
      "name": "Hammer Curl",
      "video": "https://youtu.be/xsOm9xn83-8"
    },
    {
      "name": "Dumbbell Spider Curl",
      "video": "https://youtu.be/y_GK6fn7raU"
    },
    {
      "name": "Alternating Dumbbell Curl",
      "video": "https://youtu.be/S97e09rLmEU"
    },
    {
      "name": "Cable Rope Twist Curl",
      "video": "https://youtu.be/sR_EdrSruyQ"
    }
  ],
  "Calves": [
    {
      "name": "Calves on Calf Machine",
      "video": "https://youtu.be/wrPN51LyOUE"
    },
    {
      "name": "Stair Calves",
      "video": "https://youtu.be/mucRuC4sEjQ"
    },
    {
      "name": "Calves on Leg Press",
      "video": "https://youtu.be/oRRs1bGzimM"
    },
    {
      "name": "Smith Machine Calves",
      "video": "https://youtu.be/IkrC1u5e-RQ"
    }
  ],
  "Chest Isolation": [
    {
      "name": "Flat Dumbbell Flye",
      "video": "https://youtu.be/t2Kk-TOhq14"
    },
    {
      "name": "Incline Dumbbell Flye",
      "video": "https://youtu.be/_GBEHrc_V5U"
    },
    {
      "name": "Cable Flye",
      "video": "https://youtu.be/60Ai9_c60xg"
    },
    {
      "name": "High Cable Flye",
      "video": "https://youtu.be/ipoTKasbDyQ"
    },
    {
      "name": "Machine Chest Flye",
      "video": "https://youtu.be/6L7xI3jO_GU"
    },
    {
      "name": "Cable Incline Flye",
      "video": "https://youtu.be/UPGRju60F60"
    },
    {
      "name": "Pec Dec Flye",
      "video": "https://youtu.be/ZYM1mNayaeI"
    }
  ],
  "Chest Isolation or Triceps": [
    {
      "name": "Flat Dumbbell Flye",
      "video": "https://youtu.be/t2Kk-TOhq14"
    },
    {
      "name": "Incline Dumbbell Flye",
      "video": "https://youtu.be/_GBEHrc_V5U"
    },
    {
      "name": "Cable Flye",
      "video": "https://youtu.be/60Ai9_c60xg"
    },
    {
      "name": "High Cable Flye",
      "video": "https://youtu.be/ipoTKasbDyQ"
    },
    {
      "name": "Machine Chest Flye",
      "video": "https://youtu.be/6L7xI3jO_GU"
    },
    {
      "name": "Dips",
      "video": "https://youtu.be/B48xWtzMHxk"
    },
    {
      "name": "Cable Incline Flye",
      "video": "https://youtu.be/UPGRju60F60"
    },
    {
      "name": "Pec Dec Flye",
      "video": "https://youtu.be/ZYM1mNayaeI"
    },
    {
      "name": "Assisted Dips",
      "video": "https://youtu.be/a5_JKN7j7Ug"
    },
    {
      "name": "Skullcrusher",
      "video": "https://youtu.be/hJLXuvZd05w"
    },
    {
      "name": "EZ Bar Overhead Tricep Extension",
      "video": "https://youtu.be/U3SkMY6jw5M"
    },
    {
      "name": "JM Press",
      "video": "https://youtu.be/daSL236nYZs"
    },
    {
      "name": "Barbell Overhead Tricep Extension",
      "video": "https://youtu.be/He-GN_4MAY4"
    },
    {
      "name": "Seated EZ Bar Overhead Tricep Extension",
      "video": "https://youtu.be/pOX1m37rOWo"
    },
    {
      "name": "Seated Barbell Overhead Tricep Extension",
      "video": "https://youtu.be/aNzU6AYZiEs"
    },
    {
      "name": "Dumbbell Skullcrusher",
      "video": "https://youtu.be/TtXlapucVxM"
    },
    {
      "name": "Cable Overhead Tricep Extension",
      "video": "https://youtu.be/B21LHpkamJM"
    },
    {
      "name": "Cable Tricep Pushdown",
      "video": "https://youtu.be/B33bKk_r5PU"
    },
    {
      "name": "Cable Rope Pushdown",
      "video": "https://youtu.be/tu2Q82-HMg0"
    },
    {
      "name": "Bar Skull",
      "video": "https://youtu.be/gYbmiluG5Ho"
    }
  ],
  "Horizontal Push": [
    {
      "name": "Medium Grip Bench Press",
      "video": "https://youtu.be/Dl-by6_vATQ"
    },
    {
      "name": "Wide Grip Bench Press",
      "video": "https://youtu.be/ILToidt_G0U"
    },
    {
      "name": "Flat Dumbbell Bench Press",
      "video": "https://youtu.be/20_pP7oaH34"
    },
    {
      "name": "Close Grip Bench Press",
      "video": "https://youtu.be/3s_QUA4HcxI"
    },
    {
      "name": "Flat Machine Bench Press",
      "video": "https://youtu.be/cg4tsxQ1BP4"
    },
    {
      "name": "Pushup",
      "video": "https://youtu.be/TM_PeJIdQwE"
    },
    {
      "name": "Close Grip Pushup",
      "video": "https://youtu.be/PFtO-p5VLO0"
    }
  ],
  "Incline Push": [
    {
      "name": "Incline Medium Grip Bench Press",
      "video": "https://youtu.be/zWRCV_td3I8"
    },
    {
      "name": "Incline Wide Grip Bench Press",
      "video": "https://youtu.be/MDuOnEyof1w"
    },
    {
      "name": "Low Incline Dumbbell Press",
      "video": "https://youtu.be/efDlxayx234"
    },
    {
      "name": "Incline Dumbbell Press",
      "video": "https://youtu.be/LYZDsNv8kJ8"
    },
    {
      "name": "Incline Close Grip Bench Press",
      "video": "https://youtu.be/2JIPv1E5a0I"
    },
    {
      "name": "Incline Machine Bench Press",
      "video": "https://youtu.be/eaI0E6ZcwM4"
    }
  ],
  "Incline Push or Front Delts": [
    {
      "name": "Incline Medium Grip Bench Press",
      "video": "https://youtu.be/zWRCV_td3I8"
    },
    {
      "name": "Standing Barbell Shoulder Press",
      "video": "https://youtu.be/n9RZ6FEthGU"
    },
    {
      "name": "Incline Wide Grip Bench Press",
      "video": "https://youtu.be/MDuOnEyof1w"
    },
    {
      "name": "Seated Barbell Shoulder Press",
      "video": "https://youtu.be/dF9Pm_-2zmg"
    },
    {
      "name": "Low Incline Dumbbell Press",
      "video": "https://youtu.be/efDlxayx234"
    },
    {
      "name": "Seated Dumbbell Shoulder Press",
      "video": "https://youtu.be/RGFdTZznnRs"
    },
    {
      "name": "Incline Dumbbell Press",
      "video": "https://youtu.be/LYZDsNv8kJ8"
    },
    {
      "name": "High Incline Dumbbell Press",
      "video": "https://youtu.be/YIqmLutlM1g"
    },
    {
      "name": "Incline Close Grip Bench Press",
      "video": "https://youtu.be/2JIPv1E5a0I"
    },
    {
      "name": "Shoulder Press Machine",
      "video": "https://youtu.be/W6kJbZeFssU"
    },
    {
      "name": "Incline Machine Bench Press",
      "video": "https://youtu.be/eaI0E6ZcwM4"
    },
    {
      "name": "Standing Dumbbell Shoulder Press",
      "video": "https://youtu.be/Ax_6UXGQo7o"
    }
  ],
  "Glutes": [
    {
      "name": "Barbell Walking Lunge",
      "video": "https://youtu.be/vNgwqFsVstY"
    },
    {
      "name": "Dumbbell Walking Lunge",
      "video": "https://youtu.be/LRgZFHceZGo"
    },
    {
      "name": "Sumo Squat",
      "video": "https://youtu.be/wjw-4R5VR20"
    },
    {
      "name": "Deficit Deadlift",
      "video": "https://youtu.be/WWS1rPFPyiQ"
    },
    {
      "name": "25's Deadlift",
      "video": "https://youtu.be/7If7L0lAur8"
    },
    {
      "name": "Sumo Deadlift",
      "video": "https://youtu.be/xp1IeyTOB4U"
    },
    {
      "name": "Deadlift",
      "video": "https://youtu.be/euEPxA3gsDo"
    },
    {
      "name": "Hex Bar Deadlift",
      "video": "https://youtu.be/f-_q_3tN6Yo"
    },
    {
      "name": "Bulgarian Split Squats",
      "video": ""
    }
  ],
  "Hamstrings Hip Hinge": [
    {
      "name": "Stiff-Legged Deadlift",
      "video": "https://youtu.be/zbYgjREbdb0"
    },
    {
      "name": "Low Bar Good Morning",
      "video": "https://youtu.be/Z3AC4mmiKhw"
    },
    {
      "name": "High Bar Good Morning",
      "video": "https://youtu.be/hzHJugCcT6g"
    },
    {
      "name": "45 Degree Back Raise",
      "video": "https://youtu.be/OMUGU1Vh8Ao"
    }
  ],
  "Hamstrings Isolation": [
    {
      "name": "Lying Leg Curl",
      "video": "https://youtu.be/m4KB9-Uo4Kc"
    },
    {
      "name": "Seated Leg Curl",
      "video": "https://youtu.be/BHxrogNaKoo"
    },
    {
      "name": "Single-Leg Leg Curl",
      "video": "https://youtu.be/SMln-yOUKSA"
    }
  ],
  "Quads": [
    {
      "name": "High Bar Squat",
      "video": "https://youtu.be/2-o_-HTPhv8"
    },
    {
      "name": "Close Stance Feet Forward Squats",
      "video": "https://youtu.be/ppluAD4MHK8"
    },
    {
      "name": "Machine Feet Forward Squat",
      "video": "https://youtu.be/SYji94GabJg"
    },
    {
      "name": "Leg Press",
      "video": "https://youtu.be/mJSsWpuyiCM"
    },
    {
      "name": "Hack Squat",
      "video": "https://youtu.be/SOyO4LHjhX4"
    },
    {
      "name": "Front Squat",
      "video": "https://youtu.be/lNYA35p8XJQ"
    },
    {
      "name": "Front Squat (Alernate Grip)",
      "video": "https://youtu.be/uFEPuNtHoOU"
    },
    {
      "name": "Leg Extension",
      "video": ""
    }
  ],
  "Front Delts": [
    {
      "name": "Standing Barbell Shoulder Press",
      "video": "https://youtu.be/n9RZ6FEthGU"
    },
    {
      "name": "Seated Barbell Shoulder Press",
      "video": "https://youtu.be/dF9Pm_-2zmg"
    },
    {
      "name": "Seated Dumbbell Shoulder Press",
      "video": "https://youtu.be/RGFdTZznnRs"
    },
    {
      "name": "High Incline Dumbbell Press",
      "video": "https://youtu.be/YIqmLutlM1g"
    },
    {
      "name": "Shoulder Press Machine",
      "video": "https://youtu.be/W6kJbZeFssU"
    },
    {
      "name": "Standing Dumbbell Shoulder Press",
      "video": "https://youtu.be/Ax_6UXGQo7o"
    }
  ],
  "Rear Delts or Side Delts": [
    {
      "name": "Barbell Facepull",
      "video": "https://youtu.be/BvX7g1yr1pY"
    },
    {
      "name": "Barbell Upright Row",
      "video": "https://youtu.be/fbFISuP7Ezk"
    },
    {
      "name": "Dumbbell Facepull",
      "video": "https://youtu.be/d90AskSQcDc"
    },
    {
      "name": "Dumbbell Upright Row",
      "video": "https://youtu.be/KkpCTyjGlZo"
    },
    {
      "name": "Cable Facepull",
      "video": "https://youtu.be/Ana4dJbCvxE"
    },
    {
      "name": "Cable Upright Row",
      "video": "https://youtu.be/FoZM6vuuKBc"
    },
    {
      "name": "Dumbbell Rear Lateral Raise",
      "video": "https://youtu.be/c32OxRaEhxM"
    },
    {
      "name": "Dumbbell Side Lateral Raise",
      "video": "https://youtu.be/pg3hz43P09w"
    },
    {
      "name": "Thumbs Down Lateral Raise",
      "video": "https://youtu.be/7P2LTF73EOM"
    }
  ],
  "Side Delts": [
    {
      "name": "Barbell Upright Row",
      "video": "https://youtu.be/fbFISuP7Ezk"
    },
    {
      "name": "Dumbbell Upright Row",
      "video": "https://youtu.be/KkpCTyjGlZo"
    },
    {
      "name": "Cable Upright Row",
      "video": "https://youtu.be/FoZM6vuuKBc"
    },
    {
      "name": "Dumbbell Side Lateral Raise",
      "video": "https://youtu.be/pg3hz43P09w"
    },
    {
      "name": "Thumbs Down Lateral Raise",
      "video": "https://youtu.be/7P2LTF73EOM"
    }
  ],
  "Horizontal Triceps": [
    {
      "name": "Skullcrusher",
      "video": "https://youtu.be/hJLXuvZd05w"
    },
    {
      "name": "JM Press",
      "video": "https://youtu.be/daSL236nYZs"
    },
    {
      "name": "Dips",
      "video": "https://youtu.be/B48xWtzMHxk"
    },
    {
      "name": "Assisted Dips",
      "video": "https://youtu.be/a5_JKN7j7Ug"
    },
    {
      "name": "Dumbbell Skullcrusher",
      "video": "https://youtu.be/TtXlapucVxM"
    },
    {
      "name": "Cable Tricep Pushdown",
      "video": "https://youtu.be/B33bKk_r5PU"
    },
    {
      "name": "Cable Rope Pushdown",
      "video": "https://youtu.be/tu2Q82-HMg0"
    },
    {
      "name": "Bar Skull",
      "video": "https://youtu.be/gYbmiluG5Ho"
    }
  ],
  "Triceps": [
    {
      "name": "Skullcrusher",
      "video": "https://youtu.be/hJLXuvZd05w"
    },
    {
      "name": "EZ Bar Overhead Tricep Extension",
      "video": "https://youtu.be/U3SkMY6jw5M"
    },
    {
      "name": "JM Press",
      "video": "https://youtu.be/daSL236nYZs"
    },
    {
      "name": "Barbell Overhead Tricep Extension",
      "video": "https://youtu.be/He-GN_4MAY4"
    },
    {
      "name": "Dips",
      "video": "https://youtu.be/B48xWtzMHxk"
    },
    {
      "name": "Seated EZ Bar Overhead Tricep Extension",
      "video": "https://youtu.be/pOX1m37rOWo"
    },
    {
      "name": "Assisted Dips",
      "video": "https://youtu.be/a5_JKN7j7Ug"
    },
    {
      "name": "Seated Barbell Overhead Tricep Extension",
      "video": "https://youtu.be/aNzU6AYZiEs"
    },
    {
      "name": "Dumbbell Skullcrusher",
      "video": "https://youtu.be/TtXlapucVxM"
    },
    {
      "name": "Cable Overhead Tricep Extension",
      "video": "https://youtu.be/B21LHpkamJM"
    },
    {
      "name": "Cable Tricep Pushdown",
      "video": "https://youtu.be/B33bKk_r5PU"
    },
    {
      "name": "Cable Rope Pushdown",
      "video": "https://youtu.be/tu2Q82-HMg0"
    },
    {
      "name": "Bar Skull",
      "video": "https://youtu.be/gYbmiluG5Ho"
    }
  ],
  "Vertical Triceps": [
    {
      "name": "EZ Bar Overhead Tricep Extension",
      "video": "https://youtu.be/U3SkMY6jw5M"
    },
    {
      "name": "Barbell Overhead Tricep Extension",
      "video": "https://youtu.be/He-GN_4MAY4"
    },
    {
      "name": "Seated EZ Bar Overhead Tricep Extension",
      "video": "https://youtu.be/pOX1m37rOWo"
    },
    {
      "name": "Seated Barbell Overhead Tricep Extension",
      "video": "https://youtu.be/aNzU6AYZiEs"
    },
    {
      "name": "Cable Overhead Tricep Extension",
      "video": "https://youtu.be/B21LHpkamJM"
    }
  ],
  "Quads or Glutes": [
    {
      "name": "High Bar Squat",
      "video": "https://youtu.be/2-o_-HTPhv8"
    },
    {
      "name": "Close Stance Feet Forward Squats",
      "video": "https://youtu.be/ppluAD4MHK8"
    },
    {
      "name": "Machine Feet Forward Squat",
      "video": "https://youtu.be/SYji94GabJg"
    },
    {
      "name": "Leg Press",
      "video": "https://youtu.be/mJSsWpuyiCM"
    },
    {
      "name": "Hack Squat",
      "video": "https://youtu.be/SOyO4LHjhX4"
    },
    {
      "name": "Front Squat",
      "video": "https://youtu.be/lNYA35p8XJQ"
    },
    {
      "name": "Front Squat (Alernate Grip)",
      "video": "https://youtu.be/uFEPuNtHoOU"
    },
    {
      "name": "Leg Extension",
      "video": ""
    },
    {
      "name": "Barbell Walking Lunge",
      "video": "https://youtu.be/vNgwqFsVstY"
    },
    {
      "name": "Dumbbell Walking Lunge",
      "video": "https://youtu.be/LRgZFHceZGo"
    },
    {
      "name": "Sumo Squat",
      "video": "https://youtu.be/wjw-4R5VR20"
    },
    {
      "name": "Deficit Deadlift",
      "video": "https://youtu.be/WWS1rPFPyiQ"
    },
    {
      "name": "25's Deadlift",
      "video": "https://youtu.be/7If7L0lAur8"
    },
    {
      "name": "Sumo Deadlift",
      "video": "https://youtu.be/xp1IeyTOB4U"
    },
    {
      "name": "Deadlift",
      "video": "https://youtu.be/euEPxA3gsDo"
    },
    {
      "name": "Hex Bar Deadlift",
      "video": "https://youtu.be/f-_q_3tN6Yo"
    },
    {
      "name": "Bulgarian Split Squats",
      "video": ""
    }
  ]
};

export const WORKOUT_SPLIT = [
  {
    "dayKey": "mon",
    "shortName": "Mon",
    "title": "Push 1",
    "subtitle": "Chest & Shoulders",
    "weekdayIndex": 1,
    "slots": [
      {
        "slotId": "p1_1",
        "label": "Horizontal Chest",
        "category": "Horizontal Push",
        "defaultExercise": "Medium Grip Bench Press",
        "setsByMode": {
          "ramp1": 3,
          "ramp2": 3,
          "work": 4,
          "peak": 4,
          "deload": 2
        },
        "repRange": "6\u20138 reps",
        "restSec": 180
      },
      {
        "slotId": "p1_2",
        "label": "Incline Chest",
        "category": "Incline Push",
        "defaultExercise": "Incline Machine Bench Press",
        "setsByMode": {
          "ramp1": 2,
          "ramp2": 3,
          "work": 3,
          "peak": 3,
          "deload": 2
        },
        "repRange": "10\u201312 reps",
        "restSec": 120
      },
      {
        "slotId": "p1_3",
        "label": "Front Delts",
        "category": "Front Delts",
        "defaultExercise": "Shoulder Press Machine",
        "setsByMode": {
          "ramp1": 2,
          "ramp2": 2,
          "work": 3,
          "peak": 3,
          "deload": 2
        },
        "repRange": "10\u201312 reps",
        "restSec": 120
      },
      {
        "slotId": "p1_4",
        "label": "Side / Rear Delts",
        "category": "Rear Delts or Side Delts",
        "defaultExercise": "Dumbbell Side Lateral Raise",
        "setsByMode": {
          "ramp1": 2,
          "ramp2": 3,
          "work": 3,
          "peak": 3,
          "deload": 2
        },
        "repRange": "12\u201315 reps",
        "restSec": 90
      },
      {
        "slotId": "p1_5",
        "label": "Triceps",
        "category": "Triceps",
        "defaultExercise": "Cable Rope Pushdown",
        "setsByMode": {
          "ramp1": 2,
          "ramp2": 2,
          "work": 3,
          "peak": 3,
          "deload": 2
        },
        "repRange": "12\u201315 reps",
        "restSec": 90
      }
    ]
  },
  {
    "dayKey": "tue",
    "shortName": "Tue",
    "title": "Pull 1",
    "subtitle": "Width & Back",
    "weekdayIndex": 2,
    "slots": [
      {
        "slotId": "pl1_1",
        "label": "Vertical Pull",
        "category": "Vertical Back",
        "defaultExercise": "Overhand Pullup",
        "setsByMode": {
          "ramp1": 3,
          "ramp2": 3,
          "work": 4,
          "peak": 4,
          "deload": 2
        },
        "repRange": "6\u20138 reps",
        "restSec": 180
      },
      {
        "slotId": "pl1_2",
        "label": "Horizontal Row",
        "category": "Horizontal Back",
        "defaultExercise": "Row Machine",
        "setsByMode": {
          "ramp1": 2,
          "ramp2": 3,
          "work": 3,
          "peak": 3,
          "deload": 2
        },
        "repRange": "10\u201312 reps",
        "restSec": 120
      },
      {
        "slotId": "pl1_3",
        "label": "Secondary Pull",
        "category": "Vertical Back",
        "defaultExercise": "Parallel Pulldown",
        "setsByMode": {
          "ramp1": 2,
          "ramp2": 2,
          "work": 3,
          "peak": 3,
          "deload": 2
        },
        "repRange": "10\u201312 reps",
        "restSec": 120
      },
      {
        "slotId": "pl1_4",
        "label": "Rear / Side Delts",
        "category": "Rear Delts or Side Delts",
        "defaultExercise": "Cable Facepull",
        "setsByMode": {
          "ramp1": 2,
          "ramp2": 3,
          "work": 3,
          "peak": 3,
          "deload": 2
        },
        "repRange": "12\u201315 reps",
        "restSec": 60
      },
      {
        "slotId": "pl1_5",
        "label": "Biceps",
        "category": "Biceps",
        "defaultExercise": "EZ Curl",
        "setsByMode": {
          "ramp1": 2,
          "ramp2": 2,
          "work": 3,
          "peak": 3,
          "deload": 2
        },
        "repRange": "12\u201315 reps",
        "restSec": 90
      }
    ]
  },
  {
    "dayKey": "wed",
    "shortName": "Wed",
    "title": "Legs",
    "subtitle": "Full Lower & Core",
    "weekdayIndex": 3,
    "slots": [
      {
        "slotId": "lg_1",
        "label": "Primary Quads",
        "category": "Quads",
        "defaultExercise": "Hack Squat",
        "setsByMode": {
          "ramp1": 3,
          "ramp2": 3,
          "work": 4,
          "peak": 4,
          "deload": 2
        },
        "repRange": "6\u20138 reps",
        "restSec": 180
      },
      {
        "slotId": "lg_2",
        "label": "Hamstring Hinge",
        "category": "Hamstrings Hip Hinge",
        "defaultExercise": "Stiff-Legged Deadlift",
        "setsByMode": {
          "ramp1": 3,
          "ramp2": 3,
          "work": 4,
          "peak": 4,
          "deload": 2
        },
        "repRange": "6\u20138 reps",
        "restSec": 180
      },
      {
        "slotId": "lg_3",
        "label": "Secondary Quads / Glutes",
        "category": "Quads or Glutes",
        "defaultExercise": "Barbell Walking Lunge",
        "setsByMode": {
          "ramp1": 2,
          "ramp2": 3,
          "work": 3,
          "peak": 3,
          "deload": 2
        },
        "repRange": "10\u201312 reps",
        "restSec": 120
      },
      {
        "slotId": "lg_4",
        "label": "Hamstring Curl",
        "category": "Hamstrings Isolation",
        "defaultExercise": "Seated Leg Curl",
        "setsByMode": {
          "ramp1": 2,
          "ramp2": 3,
          "work": 3,
          "peak": 3,
          "deload": 2
        },
        "repRange": "10\u201312 reps",
        "restSec": 120
      },
      {
        "slotId": "lg_5",
        "label": "Calves",
        "category": "Calves",
        "defaultExercise": "Calves on Calf Machine",
        "setsByMode": {
          "ramp1": 3,
          "ramp2": 3,
          "work": 4,
          "peak": 4,
          "deload": 2
        },
        "repRange": "10\u201315 reps",
        "restSec": 90
      },
      {
        "slotId": "lg_6",
        "label": "Abs",
        "category": "Abs",
        "defaultExercise": "Slant Board Sit-Up",
        "setsByMode": {
          "ramp1": 2,
          "ramp2": 3,
          "work": 3,
          "peak": 3,
          "deload": 2
        },
        "repRange": "12\u201315 reps",
        "restSec": 60
      }
    ]
  },
  {
    "dayKey": "thu",
    "shortName": "Thu",
    "title": "Push 2",
    "subtitle": "Incline & Overhead",
    "weekdayIndex": 4,
    "slots": [
      {
        "slotId": "p2_1",
        "label": "Incline Chest",
        "category": "Incline Push",
        "defaultExercise": "Incline Medium Grip Bench Press",
        "setsByMode": {
          "ramp1": 3,
          "ramp2": 3,
          "work": 4,
          "peak": 4,
          "deload": 2
        },
        "repRange": "6\u20138 reps",
        "restSec": 180
      },
      {
        "slotId": "p2_2",
        "label": "Chest / Dip",
        "category": "Chest Isolation or Triceps",
        "defaultExercise": "Dips",
        "setsByMode": {
          "ramp1": 2,
          "ramp2": 3,
          "work": 3,
          "peak": 3,
          "deload": 2
        },
        "repRange": "8\u201310 reps",
        "restSec": 120
      },
      {
        "slotId": "p2_3",
        "label": "Front Delts",
        "category": "Front Delts",
        "defaultExercise": "Seated Dumbbell Shoulder Press",
        "setsByMode": {
          "ramp1": 2,
          "ramp2": 3,
          "work": 3,
          "peak": 3,
          "deload": 2
        },
        "repRange": "10\u201312 reps",
        "restSec": 120
      },
      {
        "slotId": "p2_4",
        "label": "Side / Rear Delts",
        "category": "Rear Delts or Side Delts",
        "defaultExercise": "Dumbbell Side Lateral Raise",
        "setsByMode": {
          "ramp1": 2,
          "ramp2": 3,
          "work": 3,
          "peak": 3,
          "deload": 2
        },
        "repRange": "12\u201315 reps",
        "restSec": 90
      },
      {
        "slotId": "p2_5",
        "label": "Triceps",
        "category": "Triceps",
        "defaultExercise": "EZ Bar Overhead Tricep Extension",
        "setsByMode": {
          "ramp1": 2,
          "ramp2": 2,
          "work": 3,
          "peak": 3,
          "deload": 2
        },
        "repRange": "12\u201315 reps",
        "restSec": 90
      }
    ]
  },
  {
    "dayKey": "fri",
    "shortName": "Fri",
    "title": "Pull 2",
    "subtitle": "Row & Thickness",
    "weekdayIndex": 5,
    "slots": [
      {
        "slotId": "pl2_1",
        "label": "Horizontal Row",
        "category": "Horizontal Back",
        "defaultExercise": "Cable Row",
        "setsByMode": {
          "ramp1": 3,
          "ramp2": 3,
          "work": 4,
          "peak": 4,
          "deload": 2
        },
        "repRange": "6\u20138 reps",
        "restSec": 180
      },
      {
        "slotId": "pl2_2",
        "label": "Vertical Pull",
        "category": "Vertical Back",
        "defaultExercise": "Underhand Pulldown",
        "setsByMode": {
          "ramp1": 2,
          "ramp2": 3,
          "work": 3,
          "peak": 3,
          "deload": 2
        },
        "repRange": "10\u201312 reps",
        "restSec": 120
      },
      {
        "slotId": "pl2_3",
        "label": "Traps / Upper Back",
        "category": "Traps",
        "defaultExercise": "Dumbbell Bent Over Shrug",
        "setsByMode": {
          "ramp1": 2,
          "ramp2": 3,
          "work": 3,
          "peak": 3,
          "deload": 2
        },
        "repRange": "10\u201312 reps",
        "restSec": 90
      },
      {
        "slotId": "pl2_4",
        "label": "Rear / Side Delts",
        "category": "Rear Delts or Side Delts",
        "defaultExercise": "Cable Facepull",
        "setsByMode": {
          "ramp1": 2,
          "ramp2": 3,
          "work": 3,
          "peak": 3,
          "deload": 2
        },
        "repRange": "12\u201315 reps",
        "restSec": 60
      },
      {
        "slotId": "pl2_5",
        "label": "Biceps",
        "category": "Biceps",
        "defaultExercise": "Incline Dumbbell Curl",
        "setsByMode": {
          "ramp1": 2,
          "ramp2": 2,
          "work": 3,
          "peak": 3,
          "deload": 2
        },
        "repRange": "12\u201315 reps",
        "restSec": 90
      }
    ]
  }
];
