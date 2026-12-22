// =============================================================
// FIRST AID QUIZ - INJURY BANK
// =============================================================
// Edit this file to change an injury.
//   severity : "Minor" or "Major", as on the study guide
//   items    : the real treatment items, as on the study guide
//   decoys   : fake items. Each question shows 1 to 3 of them,
//              picked at random.
// =============================================================
const INJURIES = [
  {
    name: "Asthma",
    severity: "Minor",
    items: ["Assist with medication", "Comfortable position", "Pursed-lip breathing"],
    decoys: ["Lay flat on back", "Breathe into a paper bag", "Encourage deep, fast breaths", "Encourage light exercise"]
  },
  {
    name: "Hyperventilation",
    severity: "Minor",
    items: ["Comfortable position", "Pursed-lip breathing"],
    decoys: ["Encourage deep, fast breaths", "Initiate CPR", "Lay flat with legs raised", "Have victim hold breath as long as possible"]
  },
  {
    name: "Respiratory Distress",
    severity: "Minor",
    items: ["M/M airway", "Comfortable position", "Pursed-lip breathing"],
    decoys: ["Lay flat on back", "Encourage deep, fast breaths", "Have victim walk it off", "Give food or drink"]
  },
  {
    name: "Airway Obstruction – Partial",
    severity: "Minor",
    items: ["Encourage coughing", "Assess airway"],
    decoys: ["Start abdominal thrusts right away", "Give water to wash it down", "Blind finger sweep", "Lay flat on back"]
  },
  {
    name: "Airway Obstruction – Full",
    severity: "Minor",
    items: ["Maintain airway throughout", "Proper choking procedure", "Started at earliest possible moment"],
    decoys: ["Encourage coughing and wait", "Give water to wash it down", "Blind finger sweep", "Lay flat and wait for EMS"]
  },
  {
    name: "Fainting",
    severity: "Minor",
    items: ["Protect from further injury", "Identify & control the cause", "Encourage medical attention"],
    decoys: ["Splash water on face", "Stand victim up right away", "Give food or drink before they are alert", "Slap face to wake victim"]
  },
  {
    name: "Wound – Abrasion",
    severity: "Minor",
    items: ["Clean with clean water", "Sterile dressing", "Antibiotic ointment"],
    decoys: ["Apply a tourniquet", "Leave dirt in the wound", "Scrub hard with a dry cloth", "Apply heat"]
  },
  {
    name: "Wound – Avulsion",
    severity: "Minor",
    items: ["Clean with clean water", "Sterile dressing", "Check distal circulation"],
    decoys: ["Cut off the loose skin", "Apply heat", "Leave wound uncovered", "Pour hydrogen peroxide in the wound"]
  },
  {
    name: "Wound – Contusion",
    severity: "Minor",
    items: ["Clean with clean water", "Sterile dressing", "Apply cold"],
    decoys: ["Apply heat", "Massage the area", "Apply a tourniquet", "Drain the area with a needle"]
  },
  {
    name: "Wound – Embedded Object",
    severity: "Minor",
    items: ["Pressure around the object", "Stabilize the object", "Comfortable position"],
    decoys: ["Pull the object out", "Press directly on the object", "Push the object in further", "Wiggle object to check depth"]
  },
  {
    name: "Wound – Incision",
    severity: "Minor",
    items: ["Clean with clean water", "Sterile dressing", "Check distal circulation"],
    decoys: ["Apply heat", "Leave wound uncovered", "Apply a tourniquet right away", "Pour hydrogen peroxide in the wound"]
  },
  {
    name: "Wound – Laceration",
    severity: "Minor",
    items: ["Clean with clean water", "Sterile dressing", "Direct pressure", "Monitor vitals", "Check distal circulation"],
    decoys: ["Apply heat", "Leave wound uncovered", "Remove soaked dressings to check", "Pour hydrogen peroxide in the wound"]
  },
  {
    name: "Bruising",
    severity: "Minor",
    items: ["Ice injured area"],
    decoys: ["Apply heat", "Massage the area firmly", "Apply a tourniquet", "Drain the area with a needle"]
  },
  {
    name: "Dislocation",
    severity: "Minor",
    items: ["Rest injured part", "Immobilize in position found", "Support in comfortable position"],
    decoys: ["Pop the joint back into place", "Move joint to test its range", "Straighten the limb", "Apply heat"]
  },
  {
    name: "Fracture – Closed",
    severity: "Minor",
    items: ["Rest injured part", "Immobilize comfortably", "Apply cold", "Elevate if appropriate", "Distal circulation / sensation"],
    decoys: ["Straighten the bone", "Apply heat", "Have victim test the limb", "Massage the area"]
  },
  {
    name: "Heat Cramp",
    severity: "Minor",
    items: ["Remove from heat", "Cool water / sport drink", "Stretch cramp", "Advise to eat (restore salt)"],
    decoys: ["Apply heat to the muscle", "Keep exercising through it", "Give a hot drink", "Wrap in blankets"]
  },
  {
    name: "Muscle Cramp",
    severity: "Minor",
    items: ["Stretch muscle", "Massage along the muscle", "Apply mild heat"],
    decoys: ["Apply a tourniquet", "Keep exercising through it", "Immobilize with a splint", "Elevate above the heart"]
  },
  {
    name: "Sprain / Strain",
    severity: "Minor",
    items: ["Rest injured part", "Immobilize comfortably", "Apply cold", "Elevate"],
    decoys: ["Apply heat", "Walk it off", "Massage the area firmly", "Stretch the joint"]
  },
  {
    name: "Burn – First Degree",
    severity: "Minor",
    items: ["M/M airway", "Flush with cool clean water"],
    decoys: ["Apply ice directly", "Apply butter or oil", "Rub the area dry", "Cover with a warm compress"]
  },
  {
    name: "Burn – Second Degree",
    severity: "Minor",
    items: ["M/M airway", "Flush with cool clean water", "Dry sterile dressing"],
    decoys: ["Pop the blisters", "Apply ice directly", "Apply butter or oil", "Use a wet, fluffy cotton dressing"]
  },
  {
    name: "Frostbite",
    severity: "Minor",
    items: ["Remove from cold", "Reheat: body heat / warm water"],
    decoys: ["Rub the area to warm it", "Rub with snow", "Pop the blisters", "Heat over an open flame"]
  },
  {
    name: "Heat Exhaustion",
    severity: "Minor",
    items: ["Remove from heat", "Cool water / sport drink if alert, not nauseous", "Advise to eat (restore salt)"],
    decoys: ["Give a hot drink", "Wrap in blankets", "Keep active to sweat it out", "Give an energy drink or coffee"]
  },
  {
    name: "Hypothermia",
    severity: "Minor",
    items: ["M/M airway", "Remove from cold", "Warm victim / raise core temp"],
    decoys: ["Rub arms and legs hard", "Give alcohol to warm up", "Place in a very hot shower", "Have victim exercise hard"]
  },
  {
    name: "Wound – Puncture",
    severity: "Minor",
    items: ["Clean with clean water", "Sterile dressing", "Direct pressure", "Monitor vitals"],
    decoys: ["Apply heat", "Probe the wound to check depth", "Leave wound uncovered", "Seal it shut with glue"]
  },
  {
    name: "Object in Nose",
    severity: "Minor",
    items: ["Assess location of object", "Treat appropriately", "Seek medical help immediately"],
    decoys: ["Push the object in further", "Tilt head back", "Probe with tweezers until it comes out", "Have victim sniff in hard"]
  },
  {
    name: "Object in Nose – Easily Seen",
    severity: "Minor",
    items: ["Remove object gently", "Treat appropriately"],
    decoys: ["Push the object in further", "Have victim sniff in hard", "Tilt head back", "Flush nose with water"]
  },
  {
    name: "Nosebleed",
    severity: "Minor",
    items: ["Pinch where soft nostril meets cartilage", "Tilt head slightly forward"],
    decoys: ["Tilt head back", "Pack nose with tissue", "Lay flat on back", "Blow nose hard"]
  },
  {
    name: "Dental Injury",
    severity: "Minor",
    items: ["M/M airway", "Control bleeding"],
    decoys: ["Scrub the tooth root clean", "Tilt head back", "Swallow the blood", "Throw out the tooth"]
  },
  {
    name: "Bite – Human/Animal/Insect",
    severity: "Minor",
    items: ["M/M airway", "Control bleeding"],
    decoys: ["Suck out the venom", "Apply heat", "Apply a tourniquet", "Catch the animal"]
  },
  {
    name: "External Bleeding – Severe",
    severity: "Minor",
    items: ["Firm direct pressure, clean material", "Comfortable position", "Check distal circulation"],
    decoys: ["Remove soaked dressings to check", "Apply heat", "Rinse until bleeding stops", "Leave wound open to the air"]
  },
  {
    name: "Shock",
    severity: "Minor",
    items: ["Maintain body temperature", "Monitor vitals", "Rest & reassure", "Treat the cause", "Best recovery position"],
    decoys: ["Give food and water", "Have victim walk around", "Apply ice packs", "Sit victim upright in a chair"]
  },
  {
    name: "Non-Swimmer (Water)",
    severity: "Minor",
    items: ["Quick recognition & response", "Approach so victim can’t grasp you", "Head supported above surface", "M/M airway", "Advise on prevention / facility rules"],
    decoys: ["Grab victim from the front", "Jump in without an assist", "Initiate CPR", "Wait to see if they tire out"]
  },
  {
    name: "Drowning (Water)",
    severity: "Minor",
    items: ["Assess responsiveness", "M/M airway", "Assess breathing", "Seek medical attention: later respiratory symptoms"],
    decoys: ["Push on stomach to drain water", "Send home once they feel better", "Hold upside down to drain water", "Give food or drink"]
  },
  {
    name: "Aspiration (Water)",
    severity: "Minor",
    items: ["Encourage coughing", "M/M airway", "Medical help immediately if breathing trouble within 72 h"],
    decoys: ["Push on stomach to drain water", "Give water to clear the throat", "Return to swimming right away", "Hold breath as long as possible"]
  },
  {
    name: "Cardiac Arrest",
    severity: "Major",
    items: ["Initiate CPR"],
    decoys: ["Place in recovery position", "Wait to see if breathing returns", "Give water", "Raise legs and wait for EMS"]
  },
  {
    name: "Cardiac Arrest – Pregnant",
    severity: "Major",
    items: ["Initiate CPR", "Wedge under right side of abdomen"],
    decoys: ["Wedge under left side of abdomen", "Place in recovery position", "Push on the abdomen instead of the chest", "Wait for EMS before CPR"]
  },
  {
    name: "Cardiac Arrest – Vomit",
    severity: "Major",
    items: ["Initiate CPR", "Roll victim to side", "Drain & finger sweep mouth"],
    decoys: ["Keep giving breaths through the vomit", "Sit victim up", "Tilt head back to clear mouth", "Stop CPR and wait for EMS"]
  },
  {
    name: "Cardiac – Gastric Distension",
    severity: "Major",
    items: ["Initiate CPR", "Reposition head / airway", "Adjust delivery of breath"],
    decoys: ["Press on stomach to release air", "Give bigger, faster breaths", "Sit victim up", "Stop CPR and wait for EMS"]
  },
  {
    name: "Spinal – Non-Breathing",
    severity: "Major",
    items: ["Smooth rollover / immobilization", "Restrict further movement", "Initiate CPR"],
    decoys: ["Ask victim to remain still", "Sit victim up", "Wait for EMS before CPR", "Place a pillow under the head"]
  },
  {
    name: "Spinal – Breathing",
    severity: "Major",
    items: ["Immobilize / restrict movement", "Ask victim to remain still", "Monitor vitals"],
    decoys: ["Initiate CPR", "Sit victim up", "Turn head side to side to check movement", "Place a pillow under the head"]
  },
  {
    name: "Internal Abdominal Bleeding",
    severity: "Major",
    items: ["M/M airway", "Comfortable position"],
    decoys: ["Give food and water", "Massage the abdomen", "Apply heat", "Have victim walk around"]
  },
  {
    name: "Amputation – Partial",
    severity: "Major",
    items: ["Direct pressure", "Sterile dressing", "Tourniquet", "Reposition part & immobilize"],
    decoys: ["Finish removing the part", "Recover part(s) & secure", "Leave the part hanging free", "Apply heat"]
  },
  {
    name: "Amputation – Complete",
    severity: "Major",
    items: ["Direct pressure", "Sterile dressing", "Tourniquet", "Recover part(s) & secure"],
    decoys: ["Put the part directly on ice", "Reposition part & immobilize", "Reattach the part", "Throw out the part"]
  },
  {
    name: "Chest Wound (Bleeding)",
    severity: "Major",
    items: ["Comfortable position", "Protect & support area", "Monitor vitals", "Non-adhering dressing"],
    decoys: ["Remove any object in the wound", "Pack the wound tightly", "Lay face down", "Fluffy cotton dressing on the wound"]
  },
  {
    name: "Fracture – Open",
    severity: "Major",
    items: ["Rest injured part", "Immobilize in position found", "Clean bandage over bone", "Apply cold"],
    decoys: ["Push the bone back in", "Straighten the limb", "Apply heat", "Scrub the bone clean"]
  },
  {
    name: "Bleeding – Life-Threatening Limb",
    severity: "Major",
    items: ["Comfortable position", "Firm direct pressure, clean material", "Tourniquet", "Check distal circulation"],
    decoys: ["Loosen tourniquet every few minutes", "Rinse until bleeding stops", "Remove soaked dressings to check", "Apply heat"]
  },
  {
    name: "Angina",
    severity: "Major",
    items: ["Comfortable position", "Assist with medication", "Loosen clothing, neck & chest"],
    decoys: ["Encourage a light walk", "Initiate CPR", "Lay flat with legs raised", "Have victim drive to hospital"]
  },
  {
    name: "Angina – No Medication",
    severity: "Major",
    items: ["Comfortable position", "Loosen clothing, neck & chest", "Monitor vitals"],
    decoys: ["Assist with medication", "Use someone else’s medication", "Encourage a light walk", "Initiate CPR"]
  },
  {
    name: "Heart Attack",
    severity: "Major",
    items: ["Comfortable position", "Assist with medication", "Loosen clothing, neck & chest"],
    decoys: ["Encourage a light walk", "Initiate CPR while awake", "Lay flat with legs raised", "Have victim drive to hospital"]
  },
  {
    name: "Anaphylaxis",
    severity: "Major",
    items: ["M/M airway", "Help self-administer meds, or administer if they can’t"],
    decoys: ["Wait to see if it passes", "Induce vomiting", "Save the auto-injector for later", "Have victim walk it off"]
  },
  {
    name: "Bite – Insect, Allergic",
    severity: "Major",
    items: ["M/M airway", "Remove stinger / control bleeding", "Assist with medication"],
    decoys: ["Wait to see if it passes", "Suck out the venom", "Apply heat", "Apply a tourniquet"]
  },
  {
    name: "Diabetes",
    severity: "Major",
    items: ["Assist with medication or sugar", "Encourage medical attention", "Comfortable position"],
    decoys: ["Withhold all sugar", "Have victim exercise", "Give plain water only", "Induce vomiting"]
  },
  {
    name: "Heatstroke",
    severity: "Major",
    items: ["M/M airway", "Remove from heat", "Remove outer clothing", "Cool victim / lower core temp"],
    decoys: ["Give a hot drink", "Wrap in blankets", "Keep active to sweat it out", "Stretch cramp"]
  },
  {
    name: "Stroke",
    severity: "Major",
    items: ["M/M airway", "Comfortable position", "Loosen clothing, neck & chest"],
    decoys: ["Give food or drink", "Have victim walk around", "Assist with nitroglycerin", "Initiate CPR while awake"]
  },
  {
    name: "Transient Ischemic Attack (TIA)",
    severity: "Major",
    items: ["M/M airway", "Comfortable position", "Loosen clothing, neck & chest", "Encourage medical attention"],
    decoys: ["Skip medical help once symptoms stop", "Give food or drink", "Have victim walk around", "Assist with nitroglycerin"]
  },
  {
    name: "Seizure",
    severity: "Major",
    items: ["Protect from further injury", "Monitor vitals"],
    decoys: ["Hold victim down", "Put something in the mouth", "Give water during the seizure", "Splash water on face"]
  },
  {
    name: "Tonic-Clonic Seizure – Land",
    severity: "Major",
    items: ["Clear objects around victim", "M/M airway"],
    decoys: ["Hold victim down", "Put something in the mouth", "Keep head above water", "Give water during the seizure"]
  },
  {
    name: "Tonic-Clonic Seizure – Water",
    severity: "Major",
    items: ["Clear objects around victim", "M/M airway", "Keep head above water", "Effective removal from water"],
    decoys: ["Hold victim still against the wall", "Put something in the mouth", "Leave them until the seizure ends", "Turn victim face down"]
  },
  {
    name: "Eye Injury",
    severity: "Major",
    items: ["Treat appropriately", "Bandage", "Keep eyes still"],
    decoys: ["Rub the eye", "Press on the eye", "Have victim look around", "Remove a stuck contact with tweezers"]
  },
  {
    name: "Eye Injury – Chemical",
    severity: "Major",
    items: ["Flush with water continuously", "Bandage", "Keep eyes still"],
    decoys: ["Neutralize with another chemical", "Rub the eye", "Flush toward the other eye", "Rinse for a few seconds only"]
  },
  {
    name: "Eye Injury – Foreign Object",
    severity: "Major",
    items: ["Flush with water", "Bandage", "Keep eyes still"],
    decoys: ["Rub the eye", "Remove object with tweezers", "Press on the eye", "Have victim look around"]
  },
  {
    name: "Head Injury",
    severity: "Major",
    items: ["Minimize movement", "Treat bleeding, bruising, swelling", "Monitor vitals"],
    decoys: ["Sit victim up and walk them around", "Shake victim to keep awake", "Press hard on a soft spot", "Turn head side to side to check movement"]
  },
  {
    name: "Chest Injury",
    severity: "Major",
    items: ["Comfortable position", "Protect & support area", "Monitor vitals"],
    decoys: ["Wrap chest tightly", "Lay face down", "Massage the area", "Press hard on the ribs"]
  },
  {
    name: "Burn – Third Degree",
    severity: "Major",
    items: ["M/M airway", "Flush with cool clean water", "Dry sterile dressing"],
    decoys: ["Apply ice directly", "Apply butter or oil", "Peel off stuck clothing", "Pop the blisters"]
  },
  {
    name: "Poisoning",
    severity: "Major",
    items: ["Assess responsiveness", "M/M airway", "Assess breathing", "Follow product label / WHMIS sheet", "Secure poison & container"],
    decoys: ["Induce vomiting", "Throw out the container", "Neutralize with vinegar", "Smell the product to identify it"]
  },
  {
    name: "Air Embolism",
    severity: "Major",
    items: ["Assess responsiveness", "M/M airway", "Assess breathing"],
    decoys: ["Send victim back underwater", "Have victim hold their breath", "Massage sore joints", "Give food or drink"]
  },
  {
    name: "Decompression Sickness",
    severity: "Major",
    items: ["Assess responsiveness", "M/M airway", "Assess breathing"],
    decoys: ["Send victim back underwater", "Massage sore joints", "Have victim exercise", "Take a hot shower"]
  },
  {
    name: "Unconscious – Breathing",
    severity: "Major",
    items: ["Identify & control the cause", "M/M airway"],
    decoys: ["Initiate CPR", "Give food or drink", "Slap or shake victim awake", "Prop up sitting in a chair"]
  },
  {
    name: "Unconscious – Ineffective Breaths",
    severity: "Major",
    items: ["Identify & control the cause", "M/M airway", "Modified timing of ventilations"],
    decoys: ["Wait for breathing to improve", "Breathe as fast and hard as possible", "Give food or drink", "Prop up sitting in a chair"]
  }
];
