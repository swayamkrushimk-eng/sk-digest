import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ENTRIES_PER_PAGE,
  NEWS_ENTRIES,
  STORAGE_BOOKMARKS_KEY,
  STORAGE_PREFS_KEY,
} from "./data/newsEntries";
import { formatDateDisplay, getTotalPages } from "./utils/formatters";
import Masthead from "./components/Masthead";
import EntryCard from "./components/EntryCard";
import PageTurnerRail from "./components/PageTurnerRail";
import DefinitionModal from "./components/DefinitionModal";
import Toast from "./components/Toast";
import leadImgAnalytics from "./images/WhatsApp Image 2026-12-27 at 12.16.52.jpeg";
import leadImgInstagram from "./images/WhatsApp Image 2026-12-27 at 12.16.54.jpeg";
import genSecPhoto from "./images/WhatsApp Image 2026-12-27 at 12.59.24.jpeg";
import coralJubileePhoto from "./images/WhatsApp Image 2026-12-27 at 13.21.11.jpeg";
import deepToonImg from "./images/WhatsApp Image 2026-12-27 at 14.03.01.jpeg";
import eclipseImg from "./images/a78c45b594e67b1fd50d004376a3cc42.jpg";
import winningTeamImg from "./images/WhatsApp Image 2026-12-27 at 14.45.57.jpeg";
import manjulaaPhoto from "./images/WhatsApp Image 2026-12-27 at 14.56.37.jpeg";
import p2StagePhoto from "./images/WhatsApp Image 2026-12-27 at 16.09.48.jpeg";
import sureshDharurPhoto from "./images/WhatsApp Image 2026-12-27 at 16.20.15.jpeg";
import sudhakarPhoto from "./images/WhatsApp Image 2026-12-27 at 16.53.52.jpeg";
import rockArtPhoto from "./images/WhatsApp Image 2026-12-27 at 16.44.13.jpeg";

function loadBookmarks() {
  try {
    const raw = localStorage.getItem(STORAGE_BOOKMARKS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? new Set(parsed) : new Set();
  } catch {
    return new Set();
  }
}

function WireframePage({ page = 1 }) {
  if (page === 2) {
    return (
      <div className="four-column-grid wireframe-grid wireframe-grid-p2">
        <section className="wireframe-box wf-full-col wf-full-col-1 wf-p2-snippets" aria-label="Snippets">
          <h2 className="wf-p2-snippets-title">Snippets</h2>
          <div className="wf-p2-snippets-body">
            <ol className="wf-p2-snippets-list">
              <li>Snake in the auditorium</li>
              <li>Rock painting for Coral Jubilee</li>
              <li>Lunch fun time</li>
              <li>Media presence at Coral Jubilee</li>
              <li>MK the task master</li>
              <li>The El Nino effect</li>
            </ol>

            <h3 className="wf-p2-snippets-subhead">ROCK ART</h3>
            <figure className="wf-p2-snippets-fig">
              <img
                src={rockArtPhoto}
                alt="Telangana folklore rock art painted along the Swayamkrushi boundary wall"
              />
            </figure>
            <p>
              Art teacher Bharati Saini and her group of enthusiastic students converted the rocks along the boundary wall into a canvas to display their artistic skills couple of days before the Coral Jubilee celebrations. The rock paintings served as an eye-catching beautiful background to the massive shamiana put up for the function. Visitors were seen appreciating the art, mostly from Telangana folklore. In fact, Social media influencer Lalitha Iyer used a picture of the rock art canvas for her article on Swayamkrushi.
            </p>

            <h3 className="wf-p2-snippets-subhead">MEDIA PRESENCE</h3>
            <p>
              It was heart-warming and a pleasure to see the entire media descending on the Swayamkrushi campus for the Coral Jubilee celebrations on November 16. From television channels to print media and social media influencers were present in strength to cover the milestone event. The function was covered extensively by major television channels including ETV, Saakshi, TV9, NTV, ABN Telugu and even Doordarshan besides other Youtube channels. Popular newspapers including Deccan Chronicle, The Hindu, Telangana Today, Metro India carried detailed articles on the event. A surprise package was a three-column report along with pictures of the event in Mumbai-based Free Press Journal. It marked the arrival, deservedly, of Swayamkrushi on the media scene.
            </p>
          </div>
        </section>

        <section className="wireframe-box wf-p2-director" aria-label="Coral Jubilee – Crowning Glory">
          <div className="wf-tiles wf-tiles-3" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="wf-p2-director-header">
            <h2 className="wf-p2-director-title">
              Coral Jubilee &ndash; Crowning Glory
            </h2>
            <figure className="wf-p2-director-stamp">
              <img
                src={manjulaaPhoto}
                alt="Manjulaa Kalyaan, Founder-Director"
              />
              <figcaption className="wf-p2-director-caption">
                Manjulaa Kalyaan
                <br />
                <span className="wf-p2-director-role">Founder-Director</span>
              </figcaption>
            </figure>
          </div>
          <div className="wf-p2-director-body">
            <p>
              The year just gone by &ndash; 2026 &ndash; was a very significant one for Swayamkrushi for more reasons than one. On the academic front, after having successfully conducted B.Ed course in Special Education (Intellectual Disability) for the past 18 years, we finally received the No Objection Certificate for a Master&rsquo;s degree course (M.Ed) in Special Education (Intellectual Disability). We hope to introduce the two-year M.Ed course from the next academic year after completion of other formalities including inspection. Swayamkrushi has also applied for permission to introduce B.Ed course in Learning Disability and a two-year diploma course in Vocational Rehabilitation and are awaiting NOC for these courses.
            </p>
            <p>
              The milestone year that it was, 2026 also saw the State government extending its approval for &lsquo;Prasthanam,&rsquo; a pilot project to identify learning disabilities in Telugu among children from English medium schools. The project is already on and work is in progress.
            </p>
            <p>
              The icing on the cake, however, was the grand Coral Jubilee celebrations of Swayamkrushi that we held on the campus on November 16. The well-attended event was a huge success with former Vice President of India M Venkaiah Naidu delivering a 10-minute video address in which he underscored the achievements of the organization and lauded the efforts towards rehabilitation and integration of persons with intellectual disabilities.
            </p>
            <p>
              Telangana Minister for Panchayat Raj, Rural Development and Women and Child Welfare Seethakka also visited the campus to mark the occasion, went around the school, saw the products made by students with intellectual disabilities and interacted with staff and students. The Minister appreciated the excellent work and said she was amazed by the skills displayed by the students. She later cut a cake to mark the milestone occasion and lit a series of 35 lamps signifying the 35 years of the organization&rsquo;s service to persons with intellectual disabilities at the main venue on Coral Ground before leaving for her other engagements. Before leaving, Seethakka promised that she would return to the institute at a later date and spend more time with everyone.
            </p>
          </div>
          <figure className="wf-p2-director-fig">
            <img
              src={p2StagePhoto}
              alt="Swayamkrushi 35 Years Coral Jubilee Celebrations stage performance"
            />
          </figure>
          <div className="wf-p2-director-body">
            <p>
              Swayamkrushi hosted a group of 20 Tibetan teachers, special educators and counselors from Dharamshala on a day-long exposure visit on December 7. The visiting teachers participated in various programmes including a workshop specially organized for them on &ldquo;Assistive Technology in Promoting Participation and Inclusion of Persons with Disabilities.&rdquo;
            </p>
            <p>
              I spoke on the importance of handling special children with care, the need for inclusiveness, strategies used for teaching special children, the importance of establishing resource rooms and various tools used for remedial teaching. Associate Professor Dr Usha K spoke about the importance of deploying &lsquo;Assistive Technology&rsquo; for Persons with Disabilities, how it can be incorporated in inclusive curriculum and how and where it can be sourced from.
            </p>
            <p>
              The organisation also celebrated all the important festivals of all denominations and national days with teachers, children, staff and students participating in the programmes enthusiastically.
            </p>
            <p>
              All in all, it was a momentous year, one that would linger in the minds of the Swayamkrushi family for a long time.
            </p>
            <p>
              Wishing you all and your families a very happy, successful, healthy and prosperous new year.
            </p>
            <p className="wf-p2-director-sign">
              <strong>MK</strong>
            </p>
          </div>
        </section>

        <section className="wireframe-box wf-p2-teachers" aria-label="Pix of the Quarter">
          <div className="wf-tiles wf-tiles-2" aria-hidden="true">
            <span />
            <span />
          </div>
          <span className="wireframe-label wf-preserve-case wf-p2-teachers-label">
            Pix of the Quarter
          </span>
        </section>

        <section className="wireframe-box wf-p2-talent" aria-label="Talent Show">
          <div className="wf-p2-talent-top">
            <span className="wireframe-label wf-preserve-case">
              Talent Show
            </span>
          </div>
        </section>

        <section className="wireframe-box wf-p2-pix-quarter" aria-label="MY STUDENTS – MY PRIDE">
          <div className="wf-tiles wf-tiles-2" aria-hidden="true">
            <span />
            <span />
          </div>
          <h2 className="wf-p2-pride-title">MY STUDENTS &ndash; MY PRIDE</h2>
          <p className="wf-p2-pride-byline">By Kotaprolu Jayasr</p>
          <div className="wf-p2-pride-body">
            <p>
              There is never a dull moment in class, what with students like Sathwik Sai and Thayamma keeping me on the toes with their constant queries on various topics. My students particularly enjoy general knowledge and can put to shame even &lsquo;normal&rsquo; students with their prowess in this area.
            </p>
            <p>
              In fact, it actually happened when a bunch of sixth graders from Suchitra International School visited our campus recently. It was indeed amazing and heart-warming to see the two groups of children mingling effortlessly and conversing in their own way! For the Suchitra students, this was their first exposure to children with intellectual disabilities and understandably, they were a little uncomfortable initially but got rid of the apprehensions once they started going around our classes.
            </p>
            <p>
              The moment of pride for me and Swayamkrushi came when the NIOS students, particularly Sathwik Sai, not only gave confident replies to GK questions thrown by the visiting students but also managed to corner them with their GK queries! The Suchitra students and teachers said they were amazed at the GK level of our students. Nothing can give a teacher more satisfaction than to see her students outshine others!
            </p>
            <p>
              In the past too, Sathwik Sai and Thayamma brought laurels to Swayamkrushi when they won the third prize in &ldquo;Quizabled,&rdquo; a competition organized by Bengaluru-based NGO Seva-in-Action for persons with disabilities. The competition was huge, involving 250 schools from across the five southern States. Thayamma and Sathwik used placards to &lsquo;portray&rsquo; the &ldquo;Telangana Movement&rdquo; while participating in the online competition.
            </p>
            <p>
              What makes their win all the more creditable and a major achievement is the fact that first two spots were taken by persons with hearing impairment which meant that their mental faculties were fully functional while both Thayamma and Sathwik are persons with intellectual disabilities. The two also got certificates of merit for scoring 20 out of 20 in the general knowledge section.
            </p>
          </div>
        </section>
      </div>
    );
  }

  if (page === 3) {
    return (
      <div className="four-column-grid wireframe-grid wireframe-grid-p3">
        <section className="wireframe-box wf-full-col wf-full-col-1 wf-p2-snippets" aria-label="Trivia">
          <h2 className="wf-p2-snippets-title">Trivia</h2>
          <div className="wf-p2-snippets-body">
            <h3 className="wf-p2-snippets-subhead">Visitors from Dharamshala</h3>
            <p>
              A group of 20 Tibetan teachers, special educators and counselors from Dharamshala were on a day-long exposure visit to Swayamkrushi on Monday, December 7, when they participated in various programmes including a workshop specially organized for them on &ldquo;Assistive Technology in Promoting Participation and Inclusion of Persons with Disabilities.&rdquo;
            </p>
            <p>
              Swayamkrushi Founder-Director Manjulaa Kalyaan, kickstarting the workshop, gave an insightful talk that covered various areas of handling special children, the need for inclusiveness, strategies used for teaching special children, the importance of establishing resource rooms and various tools used for remedial teaching. The group, drawn from about half-a-dozen Tibetan schools run under the aegis of the Department of Education under the Central Tibetan Administration in Dharamshala, participated actively in the workshop.
            </p>
            <p>
              Swayamkrushi Associate Professor Dr Usha K, who welcomed the group, outlined the objectives and mission of the organization and narrated how Manjulaa Kalyaan established the NGO way back in 1991 with just two girls and strived tirelessly to help it grow to the present stature of being a premier institute for Persons with Intellectual Disabilities. She also spoke about the importance of deploying &lsquo;Assistive Technology&rsquo; for Persons with Disabilities, how it can be incorporated in inclusive curriculum and how and where it can be sourced from.
            </p>
            <p>
              Tenzin Paldon, who completed her B.Ed from Swayamkrushi in 2015 and is now an Inclusive Education Officer with the Department of Education, Central Tibetan Administration, said the teachers were very happy with the visit and the workshop. &ldquo;We believe that this workshop will help our teachers enhance their understanding of assistive technologies, their practical applications and their role in facilitating the participation, independence and inclusion of persons with disabilities,&rdquo; she said, adding that the teachers will share their experience of the workshop with other Tibetan teachers in Dharamshala.
            </p>
            <p>
              Urgyen, a young special educator, said the visit to Swayamkrushi in general and the workshop in particular were very insightful. &ldquo;We were not fully aware of assistive technologies earlier but the workshop helped us gain insight into the usefulness and importance of incorporating it in the curriculum,&rdquo; she said.
            </p>
            <p>
              The group, post the workshop, went around the campus and interacted with the special educators besides visiting various departments including the speech, vocational and physiotherapy units. Manjulaa Kalyaan also gave a video presentation of the teaching methods at the institute and the progress made by some of the children with intellectual disabilities.
            </p>
          </div>
        </section>

        <section className="wireframe-box wf-p3-artbox" aria-label="Art Box">
          <div className="wf-tiles wf-tiles-2" aria-hidden="true">
            <span />
            <span />
          </div>
          <span className="wireframe-label wf-preserve-case">Art Box</span>
        </section>

        <section className="wireframe-box wf-p3-col4-top" aria-label="Filler">
          <span className="wireframe-label wf-preserve-case">Filler</span>
        </section>

        <section className="wireframe-box wf-p3-oncourse" aria-label="Inclusive Classroom Practice">
          <div className="wf-tiles wf-tiles-3" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="wf-p3-oncourse-header">
            <h2 className="wf-p3-oncourse-title">
              Inclusive Classroom Practice
            </h2>
            <figure className="wf-p3-oncourse-stamp">
              <img
                src={sudhakarPhoto}
                alt="Dr.Sudhakar PVB"
              />
              <figcaption className="wf-p3-oncourse-caption">
                Dr.Sudhakar PVB
              </figcaption>
            </figure>
          </div>
          <div className="wf-p3-oncourse-body">
            <p>
              For B.Ed. special education students specializing in Intellectual Disability, practical teaching in a regular classroom is an opportunity to turn inclusive education into daily practice. Inclusion is not simply placing a student with intellectual disability among classmates. It involves understanding the learner&rsquo;s strengths, needs, communication style, and pace, then planning meaningful participation in classroom activities.
            </p>
            <p>
              During teaching practice, student teachers can use Universal Design for Learning by presenting lessons in different ways. Pictures, demonstrations, simple instructions, objects, and hands-on activities can make concepts easier to understand. Visual schedules, repeated explanations, peer support, and additional time may help learners follow routines and complete tasks. Students can also be given different ways to demonstrate learning, such as speaking, pointing, matching, drawing, or using an adapted worksheet.
            </p>
            <p>
              Effective inclusion requires cooperation. B.Ed. student teachers should work closely with the regular teacher, special educator, therapists, and family. They can observe the learner, identify barriers, prepare suitable adaptations, and record progress. Short conversations with families may provide useful information about successful learning and calming strategies used at home.
            </p>
            <p>
              Most importantly, student teachers should promote respect among all classmates. Encouraging cooperation, patience, and participation helps create a classroom where learners with intellectual disability are accepted as valued members. Through thoughtful planning, reflection, and teamwork, B.Ed. students can develop the skills needed to make regular classrooms truly inclusive.
            </p>
          </div>
        </section>

        <section className="wireframe-box wf-p3-guest" aria-label="A pilgrimage with a difference">
          <div className="wf-tiles wf-tiles-2" aria-hidden="true">
            <span />
            <span />
          </div>
          <div className="wf-p3-guest-header">
            <h2 className="wf-p3-guest-title">A pilgrimage with a difference</h2>
            <figure className="wf-p3-guest-stamp">
              <img
                src={sureshDharurPhoto}
                alt="Suresh Dharur, Senior journalist and political commentator"
              />
              <figcaption className="wf-p3-guest-caption">
                Suresh Dharur
                <br />
                <span className="wf-p3-guest-role">Senior journalist and political commentator</span>
              </figcaption>
            </figure>
          </div>
          <div className="wf-p3-guest-body">
            <p>
              Every time I visit Swayamkrushi campus, it feels like a pilgrimage. In a conventional pilgrimage, we seek something for ourselves. Here, we discover something about ourselves &mdash;a discovery that helps us see life a little differently and realise that caring for another human being is the finest quality one can possess. During my first visit, my long-time journalist friend PS Jayaram took me around the campus and explained the various activities of this unique organisation, which has worked for the last 35 years to empower people with intellectual disabilities and help them lead lives of dignity. Since then, I have been a regular visitor, learning about the inspirational life stories of people nurtured by the organisation. Every visit left me humbled. Whether it is about the Group Homes concept&ndash;the first-of-its-kind experiment in the countrythat helped adult girls with intellectual disabilities to live, work and learn in a natural domestic environment or about Swayamkrushi students winning medals in Special Olympics and other sporting events or the stellar achievements of the alumni of its B.Ed Special Education programme, I found enormous dedication and empathy behind every endeavour. I also attended the organisation&rsquo;s Coral Jubilee celebrations in November, an event that was meticulously put together by its dedicated staff. The young boys and girls delivered a flawless cultural programme. I particularly like the name Swayamkrushi. It carries the idea of self-effort, of discovering what one can do, of becoming a little more independent. It may be learning a new skill. Making a choice independently. Communicating a thought. Completing a task. Or simply gaining the confidence to try something that once seemed difficult. Swayamkrushi family has created an environment where people with special needs receive equal opportunities for learning, growth, and self-expression. This is a place where compassion is not merely spoken about in grand terms, but practised every day. Where patience is not just a virtue to be admired, but a part of daily life. And where human dignity is not an abstract ideal, but something people work quietly to uphold.
            </p>
          </div>
        </section>

        <section className="wireframe-box wf-p3-bottom wf-full-col-4" aria-label="Filler">
          <span className="wireframe-label wf-preserve-case">Filler</span>
        </section>
      </div>
    );
  }

  if (page >= 4) {
    return (
      <div className="four-column-grid wireframe-grid wireframe-grid-p4">
        <section
          className="wireframe-box wf-p4-header"
          aria-label="Celebrations Activities Developments"
        >
          <div className="wf-tiles wf-tiles-4" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
          <span className="wireframe-label wf-preserve-case wf-p4-header-label">
            Celebrations&nbsp;&nbsp;&nbsp;Activities&nbsp;&nbsp;&nbsp;Developments
          </span>
        </section>

        <section className="wf-p4-row2-3" aria-label="Riddles Jokes Word quiz">
          <div className="wireframe-box wf-p4-row2-cell wf-p4-riddles" aria-label="Riddles">
            <h2 className="wf-p4-cell-title">Riddles</h2>
            <ul className="wf-p4-riddles-list">
              <li>
                <strong>How does the ocean say hi?</strong> <em>It waves!</em>
              </li>
              <li>
                <strong>Name the kind of tree you can hold in your hand?</strong> <em>A palm tree!</em>
              </li>
              <li>
                <strong>What did the left eye say to the right eye?</strong> <em>Between us, something smells!</em>
              </li>
              <li>
                <strong>What is a room with no walls?</strong> <em>A mushroom.</em>
              </li>
              <li>
                <strong>What did one math book say to the other?</strong> <em>&ldquo;I&rsquo;ve got so many problems.&rdquo;</em>
              </li>
              <li>
                <strong>A plane crashed in the jungle, and every single person died. Who survived?</strong> <em>Married couples.</em>
              </li>
              <li>
                <strong>Why was 6 afraid of 7?</strong> <em>Because 7,8,9.</em>
              </li>
            </ul>
          </div>
          <div className="wireframe-box wf-p4-row2-cell" aria-label="Jokes">
            <span className="wireframe-label wf-preserve-case">Jokes</span>
          </div>
          <div className="wireframe-box wf-p4-row2-cell" aria-label="Word quiz">
            <span className="wireframe-label wf-preserve-case">Word quiz</span>
          </div>
        </section>

        <section className="wireframe-box wf-p4-feedback" aria-label="Feedback Section">
          <div className="wf-tiles wf-tiles-4" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
          <h2 className="wf-p4-feedback-title">
            Feedback Section
          </h2>
          <div className="wf-p4-feedback-grid">
            <blockquote className="wf-p4-quote">
              <p>
                I visited the Swayamkrushi website and found it very clean, simple, and easy to navigate. I started reading some of the articles and have already read almost half of them. Honestly, it feels really good and inspiring to learn about the work being done. What touched me the most was Kalyan Mam&rsquo;s journey. Her story is truly inspiring, and the dedication, compassion, and effort behind this work are really appreciable. It&rsquo;s wonderful to see an NGO sharing such meaningful stories and making people understand the real impact of its work. Keep up the amazing work! Wishing the entire team more strength and success in this journey.
              </p>
              <cite>&ndash; hardeep176@gmail.com</cite>
            </blockquote>
            <blockquote className="wf-p4-quote">
              <p>
                Excellent initiative Eagerly awaiting to know Manjula Kalyan maam&rsquo;s experiences and learn valueable Life Lessons
              </p>
              <cite>&ndash; Visalakshy Sundar</cite>
            </blockquote>
            <blockquote className="wf-p4-quote">
              <p>
                Very good initiative to present madam&rsquo;s journey. It will be inspiring for many to learn and start working for the empowerment of children with intellectual disabilities. Congrats and all the best madam.
              </p>
              <cite>&ndash; Lakshmi Narayana Nagisetty</cite>
            </blockquote>
            <blockquote className="wf-p4-quote">
              <p>
                Congrats for this venture of writing MK&rsquo;s and SK&rsquo;s history. Achievements should be spoken of as to how much work and troubles went into building what we see as Swayam Krushi now. I have not seen any other person like Manjula in my life. God bless her with health to carry on.
              </p>
              <cite>&ndash; Malathi Mohan</cite>
            </blockquote>
            <blockquote className="wf-p4-quote">
              <p>
                It was a privilege to see and hear from pioneers who have devoted their lives to rehabilitation, especially in the field of intellectual disabilities #drmanjulakalyan. Their remarkable work has shown countless parents a path forward, often in the face of enormous challenges. Their contributions transcend accolades and recognition. Personally, their commitment and vision have deeply influenced my understanding of child development and reinforced my belief in the critical importance of early intervention.
              </p>
              <cite>&ndash; Madhavi Narayan</cite>
            </blockquote>
            <blockquote className="wf-p4-quote">
              <p>
                Madam, really your journey is motivating to serve the persons with intellectual Disabilities. Congratulations
              </p>
              <cite>&ndash; Prerana PWS</cite>
            </blockquote>
            <blockquote className="wf-p4-quote">
              <p>
                Wonderful. It will be an inspiration to many
              </p>
              <cite>&ndash; N Jagannath Das</cite>
            </blockquote>
            <blockquote className="wf-p4-quote">
              <p>
                Hi Manjula you are a great inspiration to me, I am very happy and proud to know you and a bit of your work. Congratulations!!!
              </p>
              <cite>&ndash; Usha Kanda</cite>
            </blockquote>
            <blockquote className="wf-p4-quote">
              <p>
                Yes, very much true. I experienced it several times and happy to work with him under the guidance of madam. Congrats for his concern and commitment and all the best for achieving several such milestones with innovation and creativity.
              </p>
              <cite>&ndash; Lakshmi Narayan Nagisetty (on Phani)</cite>
            </blockquote>
            <blockquote className="wf-p4-quote">
              <p>
                He&rsquo;s extremely talented intelligent hardworking he puts our intellect to shame
              </p>
              <cite>&ndash; Jaya Raman</cite>
            </blockquote>
            <blockquote className="wf-p4-quote">
              <p>
                Extraordinary work Not easy. Extremely challenging. Loads of best wishes to the entire team
              </p>
              <cite>&ndash; Padmaja Dharur (on new website)</cite>
            </blockquote>
            <blockquote className="wf-p4-quote">
              <p>
                Well done and very informative and reader friendly
              </p>
              <cite>&ndash; Lalitha Iyer (on new website)</cite>
            </blockquote>
            <blockquote className="wf-p4-quote">
              <p>
                So so happy to see you ma&rsquo;am.....am ocean of knowledge with a heart full of passion for the special needs children. Privileged to be your student. God bless you dear ma&rsquo;am
              </p>
              <cite>&ndash; Stella Myuriel</cite>
            </blockquote>
            <blockquote className="wf-p4-quote">
              <p>
                Good to see you ma&rsquo;am. Hats off to you ma&rsquo;am for your dedication and commitment towards your profession.
              </p>
              <cite>&ndash; Ajitha Rani Gandamalla</cite>
            </blockquote>
            <blockquote className="wf-p4-quote">
              <p>
                Namaste maam. Very few people have such wonderful dedication. May God give you more and more strength
              </p>
              <cite>&ndash; DV Lakshmi Malapaka</cite>
            </blockquote>
            <blockquote className="wf-p4-quote">
              <p>
                Great service for the disabled children.... all the best for your future endeavours
              </p>
              <cite>&ndash; Raj Kumar</cite>
            </blockquote>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="four-column-grid wireframe-grid">
      <section className="wireframe-box wf-lead-story" aria-label="2026 - A Momentous Year">
        <div className="wf-tiles wf-tiles-3" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <h2 className="wf-lead-headline">2026 - A Momentous Year</h2>
        <div className="wf-lead-content">
          <div className="wf-lead-col1">
            <p>
              If one were to ask a member of the Swayamkrushi family to describe 2026 in one word, what do you think the reply would be? Momentous? Yes, that would be the apt description for the year that just whizzed past us, virtually in the blink of an eye but action-packed and immensely satisfying at that. Accolades poured in for Swayamkrushi in general and Manjulaa Kalyaan in particular from the highest quarters including former Vice President M Venkaiah Naidu to State Minister Seethakka and from corporates to social media influencers.
            </p>
            <p>
              The crowning glory among all the milestones and achievements was the grand Coral Jubilee celebrations that was held in the Coral Ground of the campus to mark 35 years of the organisation&rsquo;s existence. Venkaiah Naidu, in his 10-minute virtual address on the occasion, summed it up in his own inimitable style when he pointed out: &ldquo;One must recognise the fact that 35 years of dedicated service is a significant milestone for Swayamkrushi, but it does not merely represent the passage of time, but three and a half decades of commitment, compassion and an unwavering belief in the potential of every individual. I wholeheartedly congratulate Ms. Manjulaa Kalyaan, Group Captain Suresh, other members of the management, the dedicated staff and volunteers, and all those who have contributed to this inspiring journey.&rdquo; Could we have asked for a better summary of Swayamkrushi&rsquo;s journey thus far?
            </p>
            <p>
              Minister Seethakka, who spent some time going around the stalls set up to display the products made by persons with intellectual disabilities, said she was amazed by the skill levels of the students. She appreciated the work being carried out by the organization, and particularly commended the dedication and compassion of Manjulaa Kalyaan.
            </p>
            <p>
              And then we had former IPS officer and social activist V V Laxminarayana who described Manjulaa Kalyaan as the &ldquo;pillar of India&rdquo; for her unique contribution to the society even as he lauded the yeoman services being rendered by Swayamkrushi. The other Guest of Honour Devulpalli Amar made a strong case for the media to give wider coverage to organisatons like Swayamkrushi.
            </p>
          </div>

          <div className="wf-lead-figs">
            <figure className="wf-lead-fig wf-lead-fig-2">
              <img
                src={leadImgAnalytics}
                alt="IP-Based Visitor Analytics: 1541 total unique IP visitors, 13 today's unique visitors, 10578 total page views"
              />
            </figure>

            <figure className="wf-lead-fig wf-lead-fig-3">
              <img
                src={leadImgInstagram}
                alt="Swayamkrushi Instagram profile (swayamkrushimk) showing 34 posts, 86 followers, 40 following, and 9.0K views in the last 30 days"
              />
            </figure>
          </div>

          <div className="wf-lead-below">
            <p>
              &ldquo;If the media focuses on the work being done by organizations like Swayamkrushi, it will inspire more and more people to take up such missions,&rdquo; he said in a forceful statement.
            </p>
            <p>
              Swayamkrushi also celebrated all the calender events and other scheduled programmes with the usual gusto and gaiety.
            </p>
            <p>
              And last but not the least, Swayamkrushi and Manjulaa Kalyaan made a splash on the media scene, be it television channels, newspapers or social media including Facebook and Instagram. We also relaunched our website on November 16 with a spanking new look, absorbing content, eye-catching visuals, interesting anecdotes and user-friendly navigation tools. The latest in the list of information tools that would help Swayamkrushi spread its wings further is this newsletter &lsquo;S K Digest.&rsquo; We now have a very strong presence in both the cyberworld and conventional media space, and facts and figures speak for themselves.
            </p>
            <p>
              Hope the Swayamkrushi family welcomes and enjoys SKD with the same enthusiasm that it displayed for new products through 2026. Wishing the entire SK family a very happy, joyful, healthy, safe and prosperous New Year!
            </p>
          </div>
        </div>
      </section>

      <section className="wireframe-box wf-two-col-story" aria-label="A Rare Cosmic Event">
        <div className="wf-tiles wf-tiles-2" aria-hidden="true">
          <span />
          <span />
        </div>
        <h2 className="wf-two-col-title">A Rare Cosmic Event</h2>
        <div className="wf-row2-left-grid">
          <div className="wf-two-col-content">
            <div className="wf-two-col-body">
              <p>
                On August 2, 2027, a rare and spectacular total solar eclipse will be visible across parts of Europe, North Africa, and the Middle East. This exceptional event will feature an unusually long duration of totality, lasting up to 6 minutes and 23 seconds. It will be one of the longest total solar eclipses visible from land between 1991 and 2114, making it a significant celestial occurrence of the century.
              </p>
            </div>
            <figure className="wf-two-col-fig">
              <img
                src={eclipseImg}
                alt="Total solar eclipse with glowing corona"
              />
            </figure>
            <div className="wf-two-col-body">
              <p>
                The 2027 total solar eclipse will be a rare event where the Sun fully disappears behind the Moon, creating a moment known as totality. As the Moon blocks out the Sun&rsquo;s light, a line of totality will slowly move across the world, bringing darkness to the daytime sky for a brief period. The path of totality will cover parts of southern Europe and northern Africa, where approximately 89 million people live.
              </p>
              <p>
                This phenomenon will be visible in countries, including Morocco, Algeria, Tunisia, Libya, Egypt, Sudan, Saudi Arabia, Yemen, and Somalia. According to Greg Brown, a senior astronomer at the Royal Museums Greenwich, the eclipse will last an impressive six minutes, which is exceptionally long for such a cosmic event.
              </p>
            </div>
          </div>

          <div className="wf-eclipse-facts">
            <p>
              India&rsquo;s next total solar eclipse is on March 20, 2034, while the most recent total solar eclipse visible from the country happened on July 22, 2009.
            </p>
            <p>
              <strong>Last total solar eclipse in India (July 22, 2009):</strong> Reached up to 6 minutes and 39 seconds of totality&mdash;the longest central duration of the 21st century&mdash;with its path sweeping across parts of western, central, and eastern India (including areas near Gujarat, Madhya Pradesh, Uttar Pradesh, and Bihar).
            </p>
            <p>
              <strong>Next solar eclipse visible from India (August 2, 2027):</strong> Not a total eclipse in India, though parts of the country are slated to catch a partial phase in the late afternoon. (totality lies elsewhere, such as Egypt).
            </p>
            <ul className="wf-eclipse-list">
              <li>Next total solar eclipse in India (March 20, 2034)</li>
              <li>Notable past total eclipses observed in India: October 24, 1995 (observed by astronomers at sites such as Neem Ka Thana) and February 16, 1980 (observed from camps including Hosur and Jawalgera).</li>
            </ul>
            <h4 className="wf-eclipse-subhead">Safe Indirect Viewing Methods</h4>
            <ul className="wf-eclipse-list">
              <li>
                <strong>Two-card pinhole projector:</strong> Poke a small pinhole in a piece of white card or paper. Stand with your back to the Sun, hold the pinhole card up, and project the Sun&rsquo;s image onto a second white card or the ground below.
              </li>
              <li>
                <strong>Cereal or cardboard box projector:</strong> Cut a small opening in one end of a box, cover it with foil, and poke a tiny pinhole in the foil. Cut a viewing window nearby and project the eclipse onto white paper taped inside the box while keeping your back to the Sun.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="wireframe-box wf-only-pix" aria-label="A Grand Celebration">
        <figure className="wf-only-pix-fig">
          <h3 className="wf-only-pix-title">A Grand Celebration</h3>
          <img
            src={coralJubileePhoto}
            alt="Manjulaa Kalyaan flanked by Guests of Honour VV Lakshminarayana and Devulapalli Amar releases the souvenir brought out on the occasion of Swayamkrushi's Coral Jubilee celebrations"
          />
          <figcaption className="wf-only-pix-caption">
            <strong>Milestone Occasion:</strong> Manjulaa Kalyaan flanked by Guests of Honour VV Lakshminarayana and Devulapalli Amar releases the souvenir brought out on the occasion of Swayamkrushi&rsquo;s Coral Jubilee celebrations
          </figcaption>
        </figure>
      </section>

      <section className="wireframe-box wf-row2-right" aria-label="SK kids bag 8 prizes">
        <div className="wf-tiles wf-tiles-2" aria-hidden="true">
          <span />
          <span />
        </div>
        <div className="wf-two-col-content">
          <figure className="wf-row2-right-fig">
            <img
              src={winningTeamImg}
              alt="Winning Team: The Swayamkrushi kids with their prizes"
            />
            <figcaption className="wf-row2-right-caption">
              <strong>Winning Team:</strong> The Swayamkrushi kids with their prizes
            </figcaption>
          </figure>
          <h2 className="wf-two-col-title">SK kids bag 8 prizes</h2>
          <div className="wf-two-col-body">
            <p>
              Swayamkrushi children did exceptionally well at the Medchal-Malkajgiri district level sports meet for special children organized by the district administration to commemorate the International Day of Persons with Disabilities that is celebrated every year on December 3.
            </p>
            <p>
              The group of 20 boys and girls who represented Swayamkrushi at the sports meet returned with a rich haul of eight prizes in 100 metres sprint and shot put events. Y Kalyan (above 18 years category) and Shoaib (under 18 years) bagged two prizes each in the boys events. While Shoaib took the top spot in shot put and second place in 100m sprint, Kalyan was placed second in shot put and third in 100m. Tejas bagged the first spot in shot put for boys in the 18+ category while Vishal took the second spot in shot put for under 18.
            </p>
            <p>
              Among the girls, Bhavani and Kunika took the second and third places in the 100m sprint for girls above 18 years.
            </p>
            <p>
              The sports meet was conducted on December 2 and the prize distribution ceremony was held at the District Collectorate on December 5. Mr Faizan Ahmed, Additional Collector (Local Bodies), Medchal-Malkajgiri district gave away the prizes. In all, about 250 special children with various disabilities including hearing impairment, visual impairment and intellectual disabilities from about six schools participated in the sports meet.
            </p>
          </div>
        </div>
      </section>

      <section className="wireframe-box wf-col4-top" aria-label="All the Best">
        <h2 className="wireframe-label wf-col4-heading wf-col4-top-title">
          ALL THE BEST
        </h2>
        <div className="wf-col4-body">
          <figure className="wf-col4-stamp">
            <img
              src={genSecPhoto}
              alt="Gr Capt T Suresh"
            />
            <figcaption className="wf-col4-stamp-caption">
              Gr Capt T Suresh
              <br />
              <span className="wf-col4-stamp-role">Gen Secy</span>
            </figcaption>
          </figure>
          <p>
            It gives me immense pleasure to present the first edition of our Quarterly Digest. This is a reflection of the activities, achievements and milestones that have shaped our journey over the past three months.
          </p>
          <p>
            Every edition from now on will be an opportunity to look back with pride, celebrate our collective efforts, acknowledge the contributions of our teachers and students and share the stories that inspire us.
          </p>
          <p>
            May this digest serve as not only as a record of events, but also as a reminder of our shared vision, commitment and spirit of togetherness.
          </p>
        </div>
        <div className="wf-col4-deeptoon">
          <span className="wireframe-label wf-deeptoon-label">DeepToon</span>
          <img
            src={deepToonImg}
            alt="DeepToon illustration"
            className="wf-deeptoon-img"
          />
        </div>
      </section>

      <section className="wireframe-box wf-col4-row3" aria-label="What's Inside?">
        <h3 className="wf-inside-title">What&rsquo;s Inside?</h3>
        <ul className="wf-inside-list">
          <li>
            <span className="wf-inside-pointer" aria-hidden="true">👉</span>
            <span><strong>Pg 2</strong> &ndash; From the Director&rsquo;s Desk &ndash; MK on the year just gone by</span>
          </li>
          <li>
            <span className="wf-inside-pointer" aria-hidden="true">👉</span>
            <span><strong>Pg 2</strong> &ndash; Teachers&rsquo; corner - Jayasri takes pride in her students&rsquo; prowess</span>
          </li>
          <li>
            <span className="wf-inside-pointer" aria-hidden="true">👉</span>
            <span><strong>Pg 3</strong> &ndash; First Floor Diary - Dr Sudhakar speaks on importance of Inclusive Classroom Practice</span>
          </li>
          <li>
            <span className="wf-inside-pointer" aria-hidden="true">👉</span>
            <span><strong>Pg 3</strong> &ndash; Guest Column &ndash; Senior journalist says visit to Swayamkrushi is pilgrimage</span>
          </li>
          <li>
            <span className="wf-inside-pointer" aria-hidden="true">👉</span>
            <span><strong>Pg 4</strong> &ndash; Collage of happenings in Swayamkrushi</span>
          </li>
          <li>
            <span className="wf-inside-pointer" aria-hidden="true">👉</span>
            <span><strong>Pg 4</strong> &ndash; Feedback Arena &ndash; Swayamkrushiu website, FB and Insta followers heap praise</span>
          </li>
        </ul>
      </section>
    </div>
  );
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(1);
  const [bookmarks, setBookmarks] = useState(() => loadBookmarks());
  const [modalEntryId, setModalEntryId] = useState(null);
  const [toastMessage, setToastMessage] = useState("");
  const [transition, setTransition] = useState(null);

  const viewportRef = useRef(null);
  const gridRef = useRef(null);
  const toastTimerRef = useRef(null);

  const totalPages = getTotalPages(NEWS_ENTRIES.length);

  const pageEntries = useMemo(() => {
    const startIdx = (currentPage - 1) * ENTRIES_PER_PAGE;
    return NEWS_ENTRIES.slice(startIdx, startIdx + 6);
  }, [currentPage]);

  // Persist bookmarks
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_BOOKMARKS_KEY,
        JSON.stringify([...bookmarks])
      );
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [bookmarks]);

  // Record last visit
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_PREFS_KEY,
        JSON.stringify({ lastVisitedAt: Date.now() })
      );
    } catch {
      // Ignore storage errors
    }
  }, [currentPage]);

  // Cleanup toast timer
  useEffect(() => {
    return () => clearTimeout(toastTimerRef.current);
  }, []);

  // Trigger 3D page-turn + sheen animation
  useEffect(() => {
    if (!transition) return;
    const grid = gridRef.current;
    const viewport = viewportRef.current;
    if (grid && viewport) {
      grid.classList.remove("anim-next", "anim-prev");
      viewport.classList.remove("sheen-next", "sheen-prev");
      void grid.offsetWidth;
      grid.classList.add(transition.dir === "next" ? "anim-next" : "anim-prev");
      viewport.classList.add(
        transition.dir === "next" ? "sheen-next" : "sheen-prev"
      );
    }
    if (window.scrollY > 120) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [transition]);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage("");
    }, 2600);
  }, []);

  const goToPage = useCallback(
    (targetPage) => {
      const next = Math.max(1, Math.min(totalPages, targetPage));
      if (next === currentPage) return;
      const dir = next > currentPage ? "next" : "prev";
      setCurrentPage(next);
      setTransition({ dir, id: Date.now() });
    },
    [currentPage, totalPages]
  );

  const handleTurnNext = useCallback(() => {
    if (currentPage >= totalPages) return;
    setCurrentPage(currentPage + 1);
    setTransition({ dir: "next", id: Date.now() });
  }, [currentPage, totalPages]);

  const handleGoBack = useCallback(() => {
    if (currentPage <= 1) return;
    setCurrentPage(currentPage - 1);
    setTransition({ dir: "prev", id: Date.now() });
  }, [currentPage]);

  const handleToggleBookmark = useCallback(
    (entryId) => {
      const entry = NEWS_ENTRIES.find((item) => item.id === entryId);
      if (!entry) return;

      setBookmarks((prev) => {
        const next = new Set(prev);
        if (next.has(entryId)) {
          next.delete(entryId);
          showToast(`Removed "${entry.word}" from Saved`);
        } else {
          next.add(entryId);
          showToast(`Saved "${entry.word}" to Bookmarks`);
        }
        return next;
      });
    },
    [showToast]
  );

  const handleCopyEntry = useCallback(
    (entry) => {
      const text = [
        `SK DIGEST — News Dictionary (${formatDateDisplay(entry.date)})`,
        `Category: ${entry.category}`,
        `Headline: ${entry.headline}`,
        `Word: ${entry.word} (${entry.partOfSpeech} ${entry.phonetic})`,
        `Meaning: ${entry.englishMeaning}`,
        `Telugu: ${entry.teluguMeaning}`,
        `Example: "${entry.example}"`,
        `Synonyms: ${entry.synonyms.join(", ")}`,
        `Antonyms: ${entry.antonyms.join(", ")}`,
      ].join("\n");

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          () => showToast(`Copied "${entry.word}" entry`),
          () => showToast("Copy unavailable in this browser context")
        );
      } else {
        showToast("Clipboard API unavailable");
      }
    },
    [showToast]
  );

  // Page keyboard navigation when modal is closed
  useEffect(() => {
    if (modalEntryId) return;

    function handleKeyDown(e) {
      if (e.key === "ArrowLeft") {
        goToPage(currentPage - 1);
      } else if (e.key === "ArrowRight") {
        goToPage(currentPage + 1);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [modalEntryId, currentPage, goToPage]);

  return (
    <div className="paper-shell" id="paperShell">
      <Masthead showLogo={currentPage === 1} currentPage={currentPage} />

      <main className={`newspaper-spread${currentPage >= totalPages ? " is-last-page" : ""}`} id="newspaperSpread">
        <div
          className="columns-viewport"
          id="columnsViewport"
          ref={viewportRef}
        >
          <div id="fourColumnGrid" aria-live="polite" ref={gridRef}>
            <WireframePage page={currentPage} />
          </div>
        </div>

        <PageTurnerRail
          currentPage={currentPage}
          totalPages={totalPages}
          onTurnNext={handleTurnNext}
          onGoBack={handleGoBack}
        />
      </main>

      <DefinitionModal
        entries={NEWS_ENTRIES}
        entryId={modalEntryId}
        isSaved={modalEntryId ? bookmarks.has(modalEntryId) : false}
        onToggleBookmark={handleToggleBookmark}
        onCopy={handleCopyEntry}
        onClose={() => setModalEntryId(null)}
        onSelectEntry={setModalEntryId}
      />

      <Toast message={toastMessage} />
    </div>
  );
}
