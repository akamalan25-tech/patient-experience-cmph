export type QuestionType = 'rating' | 'yesno';

export interface Question {
  id: string;
  text: string;
  type: QuestionType;
}

export interface Domain {
  id: string;
  title: string;
  questions: Question[];
}

export interface UnitForm {
  id: string;
  name: string;
  description: string;
  domains: Domain[];
}

export const formsData: Record<string, UnitForm> = {
  miu: {
    id: 'miu',
    name: 'Minor Injuries Unit (MIU)',
    description: 'Walk-in & Urgent Care — Patient Experience Survey',
    domains: [
      {
        id: 'access_arrival',
        title: '1. Access & Arrival',
        questions: [
          { id: 'miu_q1', text: 'How easy was it to find and access the MIU?', type: 'rating' },
          { id: 'miu_q2', text: 'Was signage to the unit clear and helpful?', type: 'rating' },
          { id: 'miu_q3', text: 'Were you greeted promptly and courteously on arrival?', type: 'rating' },
          { id: 'miu_q4', text: 'Was the registration / check-in process straightforward?', type: 'rating' }
        ]
      },
      {
        id: 'waiting_time_comm',
        title: '2. Waiting Time & Communication',
        questions: [
          { id: 'miu_q5', text: 'Were you informed of the expected waiting time?', type: 'rating' },
          { id: 'miu_q6', text: 'Was the waiting time acceptable for your injury?', type: 'rating' },
          { id: 'miu_q7', text: 'Were you kept informed of any delays?', type: 'rating' },
          { id: 'miu_q8', text: 'Was the waiting area comfortable and clean?', type: 'rating' }
        ]
      },
      {
        id: 'clinical_care',
        title: '3. Clinical Care',
        questions: [
          { id: 'miu_q9', text: 'Did the clinical team listen carefully to your concerns?', type: 'rating' },
          { id: 'miu_q10', text: 'Were your injury and treatment options explained clearly?', type: 'rating' },
          { id: 'miu_q11', text: 'Did you feel involved in decisions about your care?', type: 'rating' },
          { id: 'miu_q12', text: 'Was your pain or discomfort managed appropriately?', type: 'rating' },
          { id: 'miu_q13', text: 'Were your privacy and dignity respected at all times?', type: 'rating' }
        ]
      },
      {
        id: 'staff_behaviours',
        title: '4. Staff Behaviours & Compassion',
        questions: [
          { id: 'miu_q14', text: 'Did staff treat you with kindness and compassion?', type: 'rating' },
          { id: 'miu_q15', text: 'Did staff introduce themselves and explain their role?', type: 'rating' },
          { id: 'miu_q16', text: 'Did you feel safe in the care of our team?', type: 'rating' },
          { id: 'miu_q17', text: 'Were staff responsive to your questions and concerns?', type: 'rating' }
        ]
      },
      {
        id: 'discharge',
        title: '5. Discharge & Follow-Up',
        questions: [
          { id: 'miu_q18', text: 'Were you given clear written discharge instructions?', type: 'yesno' },
          { id: 'miu_q19', text: 'Were follow-up arrangements (GP, outpatient) explained?', type: 'yesno' },
          { id: 'miu_q20', text: 'Did you know who to contact if your condition worsened?', type: 'yesno' },
          { id: 'miu_q21', text: 'Were any medications or prescriptions explained clearly?', type: 'yesno' }
        ]
      }
    ]
  },
  opd: {
    id: 'opd',
    name: 'Outpatients Department (OPD)',
    description: 'Consultant Clinic & Specialist Services — Patient Experience Survey',
    domains: [
      {
        id: 'appointment_booking',
        title: '1. Appointment Booking & Access',
        questions: [
          { id: 'opd_q1', text: 'Was it easy to book your outpatient appointment?', type: 'rating' },
          { id: 'opd_q2', text: 'Was the appointment offered within a reasonable timeframe?', type: 'rating' },
          { id: 'opd_q3', text: 'Was the appointment letter / reminder clear and informative?', type: 'rating' },
          { id: 'opd_q4', text: 'Were car parking and access to the building satisfactory?', type: 'rating' }
        ]
      },
      {
        id: 'reception_waiting',
        title: '2. Reception & Waiting',
        questions: [
          { id: 'opd_q5', text: 'Were you greeted warmly and professionally on arrival?', type: 'rating' },
          { id: 'opd_q6', text: 'Was the check-in process efficient?', type: 'rating' },
          { id: 'opd_q7', text: 'Were you informed if your appointment was running late?', type: 'rating' },
          { id: 'opd_q8', text: 'Was the waiting area clean, comfortable, and private?', type: 'rating' }
        ]
      },
      {
        id: 'consultation',
        title: '3. Consultation & Communication',
        questions: [
          { id: 'opd_q9', text: 'Did the consultant / clinician listen to your concerns fully?', type: 'rating' },
          { id: 'opd_q10', text: 'Was your condition and treatment plan explained clearly?', type: 'rating' },
          { id: 'opd_q11', text: 'Were you given the opportunity to ask questions?', type: 'rating' },
          { id: 'opd_q12', text: 'Did you feel involved as a partner in your care decisions?', type: 'rating' },
          { id: 'opd_q13', text: 'Was information provided in a way you could understand?', type: 'rating' }
        ]
      },
      {
        id: 'staff_behaviours',
        title: '4. Staff Behaviours & Compassion',
        questions: [
          { id: 'opd_q14', text: 'Were all staff courteous and professional throughout?', type: 'rating' },
          { id: 'opd_q15', text: 'Did you feel respected and treated with dignity?', type: 'rating' },
          { id: 'opd_q16', text: 'Did staff demonstrate compassion and empathy?', type: 'rating' },
          { id: 'opd_q17', text: 'Were support staff (nurses, healthcare assistants) attentive?', type: 'rating' }
        ]
      },
      {
        id: 'coordination',
        title: '5. Coordination & Continuity of Care',
        questions: [
          { id: 'opd_q18', text: 'Were investigations/referrals explained and arranged promptly?', type: 'yesno' },
          { id: 'opd_q19', text: 'Were you aware of the next steps in your care pathway?', type: 'yesno' },
          { id: 'opd_q20', text: 'Did you receive written information about your appointment outcome?', type: 'yesno' },
          { id: 'opd_q21', text: 'Were you satisfied with how your GP was kept informed?', type: 'yesno' }
        ]
      }
    ]
  },
  endoscopy: {
    id: 'endoscopy',
    name: 'Endoscopy Unit',
    description: 'Diagnostic & Therapeutic Endoscopy — Patient Experience Survey',
    domains: [
      {
        id: 'pre_procedure',
        title: '1. Pre-Procedure Information & Preparation',
        questions: [
          { id: 'endo_q1', text: 'Was the pre-procedure information (letters, instructions) clear?', type: 'rating' },
          { id: 'endo_q2', text: 'Were the bowel prep / fasting instructions easy to follow?', type: 'rating' },
          { id: 'endo_q3', text: 'Did staff answer your questions before the procedure?', type: 'rating' },
          { id: 'endo_q4', text: 'Were the consent process and your options explained clearly?', type: 'rating' }
        ]
      },
      {
        id: 'arrival_admission',
        title: '2. Arrival & Admission',
        questions: [
          { id: 'endo_q5', text: 'Were you received promptly and professionally on arrival?', type: 'rating' },
          { id: 'endo_q6', text: 'Was the pre-assessment nursing review thorough and reassuring?', type: 'rating' },
          { id: 'endo_q7', text: 'Were the unit facilities (waiting, changing, recovery) satisfactory?', type: 'rating' },
          { id: 'endo_q8', text: 'Were delays communicated to you in a timely manner?', type: 'rating' }
        ]
      },
      {
        id: 'procedure_care',
        title: '3. Procedure & Clinical Care',
        questions: [
          { id: 'endo_q9', text: 'Did the endoscopist explain the procedure before it began?', type: 'rating' },
          { id: 'endo_q10', text: 'Was your comfort and pain managed appropriately during the procedure?', type: 'rating' },
          { id: 'endo_q11', text: 'Were your privacy and dignity respected throughout?', type: 'rating' },
          { id: 'endo_q12', text: 'Did you feel safe and well cared for during the procedure?', type: 'rating' },
          { id: 'endo_q13', text: 'Was sedation (if used) explained and administered with care?', type: 'rating' }
        ]
      },
      {
        id: 'recovery',
        title: '4. Recovery & Post-Procedure Care',
        questions: [
          { id: 'endo_q14', text: 'Were you monitored closely and attentively in recovery?', type: 'rating' },
          { id: 'endo_q15', text: 'Were results communicated to you in a clear, sensitive manner?', type: 'rating' },
          { id: 'endo_q16', text: 'Was information given about what results mean for you?', type: 'rating' },
          { id: 'endo_q17', text: 'Was recovery room care compassionate and professional?', type: 'rating' }
        ]
      },
      {
        id: 'discharge',
        title: '5. Discharge & Follow-Up',
        questions: [
          { id: 'endo_q18', text: 'Were clear written discharge instructions provided?', type: 'yesno' },
          { id: 'endo_q19', text: 'Were follow-up plans (biopsy results, review appointments) explained?', type: 'yesno' },
          { id: 'endo_q20', text: 'Did you know who to contact with concerns after going home?', type: 'yesno' },
          { id: 'endo_q21', text: 'Were post-procedure dietary or activity guidelines explained?', type: 'yesno' }
        ]
      }
    ]
  },
  daycare: {
    id: 'daycare',
    name: 'Day Care / Surgical Unit',
    description: 'Surgery & Day Case Procedures — Patient Experience Survey',
    domains: [
      {
        id: 'pre_admission',
        title: '1. Pre-Admission & Planning',
        questions: [
          { id: 'dc_q1', text: 'Were pre-admission instructions clear and easy to follow?', type: 'rating' },
          { id: 'dc_q2', text: 'Was the pre-operative assessment process thorough?', type: 'rating' },
          { id: 'dc_q3', text: 'Was fasting, medication, and preparation guidance clearly explained?', type: 'rating' },
          { id: 'dc_q4', text: 'Were your questions answered before the day of procedure?', type: 'rating' }
        ]
      },
      {
        id: 'arrival',
        title: '2. Arrival & Environment',
        questions: [
          { id: 'dc_q5', text: 'Were you welcomed and received professionally on arrival?', type: 'rating' },
          { id: 'dc_q6', text: 'Were the admission / check-in processes efficient?', type: 'rating' },
          { id: 'dc_q7', text: 'Was the day care environment clean, comfortable, and calming?', type: 'rating' },
          { id: 'dc_q8', text: 'Was your privacy maintained during preparation?', type: 'rating' }
        ]
      },
      {
        id: 'procedure',
        title: '3. Procedure & Clinical Care',
        questions: [
          { id: 'dc_q9', text: 'Was the procedure fully explained to you before it began?', type: 'rating' },
          { id: 'dc_q10', text: 'Were anaesthesia options (if applicable) discussed with you?', type: 'rating' },
          { id: 'dc_q11', text: 'Was your pain or discomfort managed effectively?', type: 'rating' },
          { id: 'dc_q12', text: 'Did you feel safe and well cared for throughout your procedure?', type: 'rating' },
          { id: 'dc_q13', text: 'Was the consent process conducted in a respectful manner?', type: 'rating' }
        ]
      },
      {
        id: 'recovery',
        title: '4. Recovery & Nursing Care',
        questions: [
          { id: 'dc_q14', text: 'Was post-operative care attentive, timely, and compassionate?', type: 'rating' },
          { id: 'dc_q15', text: 'Were you monitored and assessed appropriately after your procedure?', type: 'rating' },
          { id: 'dc_q16', text: 'Was nausea, pain, or discomfort addressed promptly?', type: 'rating' },
          { id: 'dc_q17', text: 'Did nursing staff communicate with you clearly and kindly?', type: 'rating' }
        ]
      },
      {
        id: 'discharge',
        title: '5. Discharge & After-Care',
        questions: [
          { id: 'dc_q18', text: 'Were discharge instructions provided in a clear written format?', type: 'yesno' },
          { id: 'dc_q19', text: 'Were home care guidelines explained to you and your carer/family?', type: 'yesno' },
          { id: 'dc_q20', text: 'Were follow-up or review appointments arranged before discharge?', type: 'yesno' },
          { id: 'dc_q21', text: 'Did you know who to contact if complications arose at home?', type: 'yesno' }
        ]
      }
    ]
  },
  sdu: {
    id: 'sdu',
    name: 'Step Down Unit (SDU)',
    description: 'Post-Acute & Transitional Care — Patient Experience Survey',
    domains: [
      {
        id: 'admission',
        title: '1. Admission to the Step Down Unit',
        questions: [
          { id: 'sdu_q1', text: 'Was the transfer or admission to the SDU explained clearly?', type: 'rating' },
          { id: 'sdu_q2', text: 'Were you and your family informed about what to expect in the SDU?', type: 'rating' },
          { id: 'sdu_q3', text: 'Was the admission process respectful and unhurried?', type: 'rating' },
          { id: 'sdu_q4', text: 'Were your belongings and personal needs attended to on arrival?', type: 'rating' }
        ]
      },
      {
        id: 'daily_care',
        title: '2. Daily Care & Nursing',
        questions: [
          { id: 'sdu_q5', text: 'Was nursing care consistent and attentive throughout your stay?', type: 'rating' },
          { id: 'sdu_q6', text: 'Were call bells answered promptly?', type: 'rating' },
          { id: 'sdu_q7', text: 'Were your personal care needs (hygiene, mobility) met with dignity?', type: 'rating' },
          { id: 'sdu_q8', text: 'Were medications explained and administered correctly?', type: 'rating' },
          { id: 'sdu_q9', text: 'Were you kept informed about your care plan and progress?', type: 'rating' }
        ]
      },
      {
        id: 'communication',
        title: '3. Communication & Involvement',
        questions: [
          { id: 'sdu_q10', text: 'Were you included in decisions about your own care?', type: 'rating' },
          { id: 'sdu_q11', text: 'Was your family / next of kin kept informed and involved?', type: 'rating' },
          { id: 'sdu_q12', text: 'Were test results, medical updates communicated clearly?', type: 'rating' },
          { id: 'sdu_q13', text: 'Were you able to ask questions and receive clear answers?', type: 'rating' },
          { id: 'sdu_q14', text: 'Was communication between the nursing and medical teams effective?', type: 'rating' }
        ]
      },
      {
        id: 'safety',
        title: '4. Safety & Environment',
        questions: [
          { id: 'sdu_q15', text: 'Did you feel safe at all times during your stay?', type: 'rating' },
          { id: 'sdu_q16', text: 'Was the unit clean and well-maintained throughout?', type: 'rating' },
          { id: 'sdu_q17', text: 'Were infection prevention measures (hand hygiene, PPE) visible?', type: 'rating' },
          { id: 'sdu_q18', text: 'Was noise managed to support rest and recovery?', type: 'rating' },
          { id: 'sdu_q19', text: 'Were falls prevention measures and call bells explained?', type: 'rating' }
        ]
      },
      {
        id: 'discharge',
        title: '5. Discharge Planning & Transitions of Care',
        questions: [
          { id: 'sdu_q20', text: 'Were discharge plans discussed with you early in your stay?', type: 'yesno' },
          { id: 'sdu_q21', text: 'Was home care, rehabilitation, or community support arranged?', type: 'yesno' },
          { id: 'sdu_q22', text: 'Were you and your family involved in the discharge planning process?', type: 'yesno' },
          { id: 'sdu_q23', text: 'Were written discharge instructions and medication plans provided?', type: 'yesno' },
          { id: 'sdu_q24', text: 'Were you given GP follow-up and onward referral information?', type: 'yesno' }
        ]
      },
      {
        id: 'emotional_support',
        title: '6. Emotional Support & Compassion',
        questions: [
          { id: 'sdu_q25', text: 'Did staff demonstrate kindness and compassion consistently?', type: 'rating' },
          { id: 'sdu_q26', text: 'Were your emotional and psychological needs recognised?', type: 'rating' },
          { id: 'sdu_q27', text: 'Were chaplaincy or pastoral care services offered if needed?', type: 'rating' },
          { id: 'sdu_q28', text: 'Did staff treat you as an individual, not just a patient?', type: 'rating' }
        ]
      }
    ]
  }
};
