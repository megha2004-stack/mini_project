document.addEventListener('DOMContentLoaded', function() {
    // Get the topic from the URL
    const urlParams = new URLSearchParams(window.location.search);
    const topic = urlParams.get('topic');

    // Get the content display area
    const contentDisplay = document.getElementById('contentDisplay');

    if (topic) {
        // Fetch the content for the topic
        const content = getContentForTopic(topic);
        contentDisplay.innerHTML = `<h2>Details for "${topic}":</h2><div class="dynamic-content">${content}</div>`;
    } else {
        contentDisplay.innerHTML = '<p>No topic found.</p>';
    }
});

// Function to fetch detailed content based on the topic
function getContentForTopic(topic) {
    const topicsContent = {
        'Ragging': `
            <strong>1. Indian Penal Code (IPC)</strong><br>

    <strong>Section 323:</strong> Punishment for causing hurt (e.g., physical harm during ragging).<br>
    <strong>Section 506:</strong> Punishment for criminal intimidation (e.g., threats during ragging).<br>
    <strong>Section 354:</strong> Punishment for assault or force with intent to outrage modesty (e.g., sexual harassment during ragging).<br><br>

<strong>2. Supreme Court Ruling (2001)</strong><br>

    The Supreme Court ordered all institutions to adopt a zero-tolerance policy for ragging, forming anti-ragging committees and vigilance squads.<br>
    Punishments can include suspension, fines, or expulsion.<br><br>

<strong>3. UGC Guidelines (2009)</strong><br>

    Institutions must display anti-ragging rules, set up help lines, and create anti-ragging cells.<br>
    Criminal action for offenders, including expulsion or criminal charges.<br><br>

<strong>4. Anti-Ragging Act (2009)</strong><br>

    Educational institutions must obtain affidavits from students and parents.<br>
    Severe punishment for those found guilty, including expulsion and imprisonment.<br><br>

<strong>5. State Laws</strong><br>

    Some states like Tamil Nadu and Uttar Pradesh have their own specific anti-ragging laws and regulations.<br><br>

<strong>6. Police Involvement</strong><br>

    If ragging involves criminal offenses (e.g., assault, harassment), the police can file charges under relevant sections of the IPC.<br><br>

<strong>7. Anti-Ragging Website & Helpline</strong><br>

    A national website and toll-free helpline are available for students to report ragging incidents.

`,
        
        'Revaluation': `
            <strong>1. UGC Guidelines</strong><br>

    The University Grants Commission (UGC) provides broad guidelines for revaluation in universities, ensuring transparency and fairness. Universities must have clear revaluation policies and grievance redressal mechanisms.<br><br>

<strong>2. Right to Information (RTI) Act, 2005</strong><br>

    Students can request access to their exam papers and revaluation details under the RTI Act, ensuring transparency in the evaluation process.<br><br>

<strong>3. State and University Regulations</strong><br>

    Different states and universities (e.g., Maharashtra Universities Act, Delhi University) have their own revaluation rules, including eligibility, fees, and processes for students to apply for revaluation.<br><br>

<strong>4. Supreme Court and High Court Rulings</strong><br>

    The Supreme Court has emphasized fair evaluation and transparency. High courts have ruled in favor of students if the revaluation process is found to be unfair or flawed.<br><br>

<strong>5. Key Features of Revaluation</strong><br>

    Eligibility: Usually available for undergraduate and postgraduate courses.<br>
    Process: Involves applying, paying a fee, and requesting rechecking of marks.<br>
    Scope: Typically checks for errors in marking and addition, but not for regrading subjective answers.<br.

<strong>6. Digitalization</strong><br>

    Many universities now offer online applications for revaluation and post results online for better transparency.`,

        'Fake internship': `

<strong>1. Indian Penal Code (IPC), 1860</strong><br>
  <strong> - Section 415 (Cheating)</strong>: Misleading someone to gain money, property, or benefits.<br>
  <strong>- Section 420 (Cheating and dishonestly inducing delivery of property)</strong>: Fraudulent activities involving financial loss.<br>
  <strong> - Section 468 (Forgery for purpose of cheating)</strong>: Creating fake documents or certificates.<br>
  <strong>- Section 471 (Using forged document)</strong>: Using fake or forged documents (e.g., certificates).<br><br>

<strong>2. Consumer Protection Act, 2019</strong><br>
   <strong>- Section 2(1)(d)</strong>: Defines "unfair trade practices" like offering false internships.<br>
   <strong>- Section 21</strong>: Filing complaints with consumer forums for unfair practices.<br><br>

<strong>3. Information Technology Act, 2000</strong><br>
   <strong>- Section 66C (Identity theft)</strong>: Using fake identities online to deceive others.<br>
   <strong>- Section 66D (Cheating by personation using computer resource)</strong>: Impersonating a company or individual online.<br><br>

<strong>4. Indian Contract Act, 1872</strong><br>
   <strong>- Section 19</strong>: Contracts obtained through misrepresentation can be voidable.<br>
   <strong>- Section 25</strong>: No valid contract if induced by fraud.<br><br>

<strong>5. Employment Laws</strong><br>
   <strong>- Shops and Establishment Act</strong>: Governs working conditions; applicable if false internships violate labor laws.<br>
   <strong>- Minimum Wages Act</strong>: Relevant if a fake internship involves non-payment of wages.<br><br>

<strong>6. Right to Information Act, 2005</strong><br>
   - If a government or public body is involved, interns can seek verification through RTI.<br><br>

<strong>Steps to Take:</strong><br>
<strong>1. File a police complaint</strong> (under IPC).<br>
<strong>2. Approach consumer forums</strong> for unfair trade practices.<br>
<strong>3. Report to labor authorities</strong> if employment laws are violated.<br>
`,

        'Harassment': `

<strong>1. Indian Penal Code (IPC), 1860</strong><br>
   <strong>- Section 354</strong>: <strong>Outraging modesty</strong> (physical harassment).<br>
   <strong>- Section 375</strong>: <strong>Rape </strong>(sexual assault).<br>
   <strong>- Section 509</strong>: <strong>Insulting the modesty</strong> of a woman (verbal harassment).<br>
   <strong>- Section 506</strong>: <strong>Criminal intimidation</strong> (threats).<br><br>

<strong>2. Sexual Harassment of Women at Workplace (Prevention, Prohibition, and Redressal) Act, 2013</strong><br>
   <strong>- Section 2(n)</strong>: <strong>Educational institutions</strong> are considered "workplaces" under this law.<br>
   <strong>- Section 4</strong>: Mandates <strong>Internal Complaints Committees</strong> in colleges.<br>
   <strong>- Section 11</strong>: <strong>Procedure for handling complaints </strong>of sexual harassment.<br><br>

<strong>3. Protection of Children from Sexual Offences (POCSO) Act, 2012</strong><br>
   <strong>- Section 3</strong>: Defines <strong>sexual assault</strong> on children (students under 18).<br>
   <strong>- Section 7</strong>: <strong>Sexual harassment</strong> of minors.<br><br>

<strong>4. Prevention of Atrocities Act, 1989 (SC/ST Act)</strong><br>
   <strong>- Section 3</strong>: Prevents harassment or discrimination based on caste (SC/ST students).<br>
   <strong>- Section 18</strong>: Special courts for cases of caste-based harassment.<br><br>

<strong>5. Right to Education (RTE) Act, 2009</strong><br>
   <strong>- Section 17</strong>: Ensures a <strong>safe learning environment</strong> for students.<br>
   <strong>- Section 23</strong>: Colleges must address <strong>discrimination or harassment</strong>.,br><br>

<strong>6. Indian Contract Act, 1872</strong><br>
   <strong>- Section 73</strong>: For <strong>breach of contract</strong> if harassment occurs as part of a student's educational contract (e.g., hostel or services).<br><br>

<strong>7. Universities Grants Commission (UGC) Guidelines</strong><br>
   <strong>- Anti-Ragging Guidelines</strong>: Mandates <strong>Anti-Ragging Committees</strong> and <strong>helplines</strong>.<br>
   <strong>- Sexual Harassment Guidelines</strong>: Colleges must follow <strong>UGC norms</strong> to prevent harassment.<br><br>

<strong>8. National Commission for Women (NCW) Guidelines</strong><br>
   - Provides <strong>helplines</strong> (1091) and supports colleges in creating <strong>safe spaces</strong> for women students.<br><br>

<strong>9. Information Technology Act, 2000 (IT Act)</strong><br>
   <strong>- Section 66E</strong>: Punishes <strong>online harassment</strong> (sharing private content).<br>
   <strong>- Section 72</strong>: <strong>Breach of confidentiality</strong> (misuse of private student info).<br><br>

<strong>10. Mental Healthcare Act, 2017</strong><br>
   <strong>- Section 3</strong>: Addresses <strong>mental harassment</strong> and provides <strong>psychological support</strong>.<br><br>

---<br>

<strong>Steps for Redressal:</strong><br>
1. <strong>File a complaint</strong> with <strong>Internal Complaints Committee (ICC)</strong> or <strong>Anti-Ragging Committee</strong>.<br>
2. <strong>College action</strong>: <strong>Suspension</strong> or <strong>expulsion</strong> of offenders.<br>
3. <strong>Police reporting</strong>: For severe cases under <strong>IPC</strong> or <strong>POCSO</strong>.<br>
4. <strong>Grievance redressal</strong>: Use <strong>counseling</strong> or legal channels. `,

        'Midday meal irregularities': `

<strong>1. National Food Security Act, 2013</strong><br>
   <strong>- Section 4</strong>: Provides for <strong>nutritious meals</strong> for children (6-14 years).<br>
   <strong>- Section 5</strong>: Ensures <strong>minimum nutritional standards</strong> for meals.<br>
   <strong>- Section 30</strong>: Mandates <strong>grievance redressal</strong> mechanisms for complaints.<br><br>

<strong>2. Right to Education (RTE) Act, 2009</strong><br>
   <strong>- Section 3(1)</strong>: Guarantees <strong>free education</strong> and meals under the Mid-Day Meal Scheme.<br>
   <strong>- Section 27:</strong> Government responsibility to ensure proper <strong>implementation</strong> of the scheme.<br><br>

<strong>3. The Prevention of Corruption Act, 1988</strong><br>
   <strong>- Section 7, 13, 15</strong>: Deals with <strong>misappropriation of funds</strong>, <strong>corruption</strong>, and <strong>fraud</strong> by public servants involved in the scheme.<br><br>

<strong>4. Food Safety and Standards Act, 2006</strong><br>
   <strong>- Section 26**: Ensures <strong>food safety standards</strong> for meals.
   <strong>- Section 44**: Regulates <strong>quality and hygiene</strong> of food served in schools.<br><br>

<strong>5. Essential Commodities Act, 1955</strong><br>
   - Addresses <strong>diversion of food supplies</strong> like rice, wheat, and pulses meant for mid-day meals.<br><br>

<strong>6. Central Civil Services (Conduct) Rules, 1964</strong><br>
   <strong>- Rule 13</strong>: Governs <strong>conduct of government officials</strong>, including those involved in mid-day meal management.<br><br>

<strong>7. State-Specific Acts and Policies</strong><br>
   - States may have their own <strong>food security laws</strong> and <strong>anti-corruption measures</strong> to address local mid-day meal irregularities.<br><br>
<strong>Key Guidelines:</strong>
   <strong>- Mid-Day Meal Scheme Guidelines</strong>: Issued by the <strong>Ministry of Education</strong> to regulate meal quality, procurement, and monitoring.<br><br>

<strong>Monitoring and Accountability</strong><br>
   <strong>- Social Audits</strong> and <strong>Grievance Redressal Mechanisms** ensure transparency and address complaints.<br><br>

<strong>Common Irregularities</strong>:<br>
   <strong>- Corruption and Misuse of Funds</strong>: Action under <strong>Prevention of Corruption Act</strong>.<br>
   <strong>- Poor Food Quality</strong>: Action under the <strong>Food Safety and Standards Act</strong>.<br>
   <strong>- Diversion of Resources</strong>: Action under <strong>Essential Commodities Act</strong> and <strong>IPC</strong>.<br><br>
`,
'Defamation':`

<strong>1. Indian Penal Code (IPC), 1860</strong><br>
   <strong>- Section 499</strong>: <strong>Definition of Defamation</strong> - Any imputation that lowers a person's reputation.<br>
   <strong>- Section 500</strong>: <strong>Punishment for Defamation</strong> - Imprisonment for up to 2 years, or a fine, or both.<br>
   <strong>- Section 501</strong>: <strong>Printing Defamatory Matter</strong> - Punishes printing defamatory content.<br>
   <strong>- Section 502</strong>: <strong>Sale of Defamatory Matter</strong> - Punishes selling defamatory content.<br><br>

<strong>2. Civil Law (Law of Torts)</strong><br>
   <strong>- Civil Suit for Damages</strong> - A defamed person can claim monetary compensation for harm to reputation under tort law.<br><br>

<strong>3. Indian Evidence Act, 1872</strong><br>
   <strong>- Section 8</strong>: <strong>Reputation as Evidence</strong> - Allows reputation to be used as evidence in defamation cases.<br>
   <strong>- Section 41</strong>: <strong>Presumption as to Documents</strong> - Relevant for written defamatory content.<br><br>
   
<strong>4. Information Technology Act, 2000</strong><br>
   <strong>- Section 66E</strong>: <strong>Punishment for Image Violation</strong> - Applies to defamation via unauthorized sharing of private images.<br>
   <strong>- Section 66A</strong>: Previously addressed <strong>online defamation</strong> but struck down by the Supreme Court in 2015 in <strong>Shreya Singhal v. Union of India</strong>.<br><br>

<strong>5. The Press Council of India Act, 1978</strong><br>
   - Regulates <strong>media defamation</strong> and provides a platform for complaints related to defamatory publications.<br><br>

<strong>6. Contempt of Courts Act, 1971</strong><br>
   <strong>- Section 2</strong>: <strong>Civil Contempt</strong> - Defamation of the judiciary.<br>
   <strong>- Section 12</strong>: <strong>Punishment for Contempt</strong> - Punishes defamatory remarks about the court.<br><br>

<strong>7. Constitution of India</strong><br>
   <strong>- Article 19(1)(a)</strong>: <strong>Freedom of Speech</strong> - Subject to reasonable restrictions, including defamation.<br>
   <strong>- Article 21</strong>: <strong>Right to Life and Personal Liberty</strong> - Includes the <strong>right to reputation</strong>.<br><br>

<strong>Key Cases</strong>:<br>
   <strong>- Subramanian Swamy v. Union of India (2016)</strong> - Upheld the constitutionality of criminal defamation.<br>
   <strong>- Rajagopal v. State of Tamil Nadu (1994)</strong> - Recognized the <strong>right to privacy</strong> in defamation cases.<br><br>

<strong>Summary</strong>:<br>
<strong>- IPC Sections 499-502</strong>: Criminal and civil defamation.<br>
<strong>- Civil Law (Tort)</strong>: Civil suits for <strong>damages</strong>.<br>
<strong>- Indian Evidence Act</strong>: Evidence related to <strong>reputation</strong>.<br>
<strong>- IT Act, Section 66E</strong>: Cyber defamation.<br>
<strong>- Press Council Act</strong>: Regulates <strong>media defamation</strong>.<br>
<strong>- Constitution</strong>: <strong>Freedom of speech</strong> with defamation exceptions.<br>`,
    
'Assault':`
 <strong>1. Indian Penal Code (IPC), 1860</strong><br>

    <strong>Section 351</strong>: Definition of assault.<br>
    <strong>Section 352</strong>: Punishment for simple assault (up to 3 months imprisonment or fine).<br>
    <strong>Section 353</strong>: Assault on public servant (up to 2 years imprisonment).<br>
    <strong>Section 324</strong>: Voluntarily causing hurt with a dangerous weapon (up to 3 years imprisonment).<br>
    <strong>Section 325</strong>: Voluntarily causing grievous hurt (up to 7 years imprisonment).<br>
    <strong>Section 326</strong>: Grievous hurt with dangerous weapon (up to 10 years imprisonment).<br>
    <strong>Section 341</strong>: Wrongful restraint (up to 1 month imprisonment).<br>
    <strong>Section 342</strong>: Wrongful confinement (up to 1 year imprisonment).<br><br>

<strong>2. Protection of Women from Domestic Violence Act, 2005</strong><br>

   <strong> Section 3:</strong> Defines <strong>domestic violence </strong>including <strong>physical assault</strong>.<br>
    <strong>Section 18-22</strong>: Protection orders and <strong>monetary relief</strong> for victims of <strong>assault</strong>.<br><br>

<strong>3. SC/ST (Prevention of Atrocities) Act, 1989</strong><br>

    <strong>Section 3</strong>: Defines <strong>atrocities</strong>, including <strong>physical assault</strong> on SC/ST individuals.<br>
    <strong>Section 18</strong>: <strong>Special courts</strong> for such offenses.<br><br>

<strong>4. Juvenile Justice (Care and Protection of Children) Act, 2015</strong><br>

   <strong> Section 75</strong>: <strong>Punishment for cruelty</strong> or assault on children.<br><br>

<strong>5. Indian Evidence Act, 1872</strong><br>

    <strong>Section 32:</strong> Statements by those unable to testify (e.g., victims of assault).<br>
    <strong>Section 45</strong>: <strong>Expert testimony</strong> in assault cases (e.g., medical reports).<br><br>

<strong>6. Criminal Procedure Code (CrPC), 1973</strong><br>

    <strong>Section 190</strong>: Cognizance of a<strong>ssault offenses.</strong><br>
    <strong>Section 156</strong>: <strong>Police investigation </strong>of assault cases.<br>
    <strong>Section 167</strong>: <strong>Remand procedure</strong> in assault cases.<br><br>

<strong>7. Indian Arms Act, 1959</strong><br>

    <strong>Section 3:</strong> Punishment for <strong>use of weapons </strong>in assault.<br><br>

<strong>8. Motor Vehicles Act, 1988</strong><br>

    <strong>Section 185</strong>:</strong> <strong>Reckless driving </strong>causing assault (hit-and-run).<br><br>

<strong>9. Amendments & Judicial Precedents</strong><br>

    <strong>Criminal Law (Amendment) Act, 2013</strong>: Stricter punishments for <strong>sexual assault</strong> and related offenses.<br>
    <strong>Key Case: State of MP v. Shambhu Dayal (2012)</strong> - Punishment for<strong> grievous assault.</strong>`,

    'Expulsion':`

<strong>1. Constitution of India</strong><br>
   <strong>- Article 21</strong>: Right to Education (includes protection from unjust expulsion).<br>
   <strong>- Article 14</strong>: Right to Equality (expulsion cannot be arbitrary or discriminatory).<br><br>

<strong>2. Right to Education (RTE) Act, 2009</strong><br>
   <strong>- Section 16</strong>: No expulsion or detention for students until age 14.<br>
   <strong>- Section 17</strong>: Protection from harassment leading to expulsion.<br><br>

<strong>3. UGC Regulations</strong><br>
   <strong>- UGC Guidelines on Disciplinary Action</strong>: Outlines proper procedures for expulsion in universities (e.g., ragging).<br><br>

<strong>4. Indian Penal Code (IPC), 1860</strong><br>
   <strong>- Section 352</strong>: Punishment for <strong>simple assault</strong> (can be a basis for expulsion).<br>
   <strong>- Section 499-502</strong>: <strong>Defamation</strong> (if expulsion is based on false accusations).<br><br>

<strong>5. Education Tribunal Act, 2020</strong><br>
   - Allows students to challenge expulsion in an <strong>Education Tribunal</strong>.<br><br>

<strong>6. Juvenile Justice (Care and Protection of Children) Act, 2015</strong><br>
   <strong>- Section 75</strong>: Protection against cruelty, including wrongful expulsion of minors.<br><br>

<strong>7. Indian Contract Act, 1872</strong><br>
   <strong>- Section 73</strong>: Breach of <strong>contract</strong> (if expulsion violates student’s admission terms).<br><br>

<strong>8. POCSO Act, 2012</strong><br>
   <strong>- Section 19</strong>: Mandatory reporting of <strong>sexual offenses</strong>, which may lead to expulsion.<br><br>

<strong>9. Sexual Harassment of Women at Workplace Act, 2013</strong><br>
   - Ensures <strong>due process** in expulsion related to <strong>sexual harassment</strong> cases.<br><br>

<strong>10. Key Case Law</strong><br>
   - <strong>T.M.A. Pai Foundation v. State of Karnataka (2002)</strong>: Upholds <strong>right to education</strong> and <strong>due process</strong> before expulsion.<br>
   - <strong>Unni Krishnan, J.P. v. State of Andhra Pradesh (1993)</strong>: Emphasizes the <strong>need for fair procedures</strong> before expulsion.<br>
`,
};

    // Return content for the requested topic
    return topicsContent[topic] || 'No detailed content available for this topic.';
}