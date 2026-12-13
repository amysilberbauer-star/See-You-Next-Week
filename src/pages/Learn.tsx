import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { BackIcon, ChevronIcon, PlayIcon, PrintIcon } from '../components/Icons';
import { ReviewedBadge, SignOffModal } from '../components/Notices';
import { FREE_COURSES, findLesson, type Course } from '../data/courses';
import { CHILDLINE } from '../data/helplines';
import { SITE } from '../data/site';
import { ageGroupFor } from '../lib/types';
import { useUser } from '../state/user';

function progress(course: Course, done: string[]) {
  const count = course.lessons.filter((l) => done.includes(l.id)).length;
  const next = course.lessons.find((l) => !done.includes(l.id)) ?? course.lessons[0];
  return { count, next, pct: Math.round((count / course.lessons.length) * 100) };
}

export function Home() {
  const { user, update } = useUser();
  if (!user) return null;
  const done = user.completedLessons;
  const group = ageGroupFor(user.age);

  return (
    <div className="stack" style={{ gap: 28 }}>
      {!user.seenSignOffNotice && <SignOffModal onClose={() => update({ seenSignOffNotice: true })} />}

      <div className="stack-sm">
        <h1 className="h1" style={{ maxWidth: 720 }}>Hello, {user.username}. This is a quiet space for you and your feelings.</h1>
        <div><ReviewedBadge /></div>
      </div>

      {group !== 'children' && (
        <div className="tint">
          Courses for {group === 'teens' ? 'teens' : 'adults'} are coming soon. For now you can explore the courses below.
        </div>
      )}

      <section className="stack" aria-labelledby="free-title">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <h2 id="free-title" className="h2" style={{ fontSize: 22 }}>Free courses</h2>
          <span className="small">Always free</span>
        </div>
        {FREE_COURSES.map((c) => <CourseCard key={c.id} course={c} done={done} />)}
      </section>

      <div className="home-extra">
        <Link to="/support" className="green-panel">
          <span className="stack-sm" style={{ gap: 4 }}>
            <strong style={{ fontSize: 16 }}>{SITE.supportName}</strong>
            <span className="sub">{SITE.supportLine} R{SITE.priceRand} a month.</span>
          </span>
          <ChevronIcon />
        </Link>
        <p className="tint" style={{ fontSize: 14, display: 'flex', alignItems: 'center' }}>
          <span>Need to talk to someone now? Call Childline free on <a href={`tel:${CHILDLINE.tel}`}><strong>{CHILDLINE.number}</strong></a>, any time.</span>
        </p>
      </div>
    </div>
  );
}

function CourseCard({ course, done }: { course: Course; done: string[] }) {
  const p = progress(course, done);
  const finished = p.count === course.lessons.length;

  return (
    <article className="card course-card" aria-labelledby={`course-${course.id}`}>
      <div className="course-head">
        <div className="stack-sm" style={{ gap: 6, flex: '999 1 320px', minWidth: 0 }}>
          <h3 id={`course-${course.id}`} style={{ fontSize: 20, fontWeight: 700 }}>
            <Link to={`/course/${course.id}`} style={{ color: 'var(--ink)', textDecoration: 'none' }}>{course.title}</Link>
          </h3>
          <p className="lead">{course.description}</p>
          <div className="row" style={{ gap: 12 }}>
            <div className="progress" style={{ width: 160 }}><span style={{ width: `${p.pct}%` }} /></div>
            <span className="small">{p.count} of {course.lessons.length} done</span>
          </div>
        </div>
        <Link to={`/lesson/${p.next.id}`} className="btn btn-primary" style={{ flex: '0 0 auto' }}>
          {finished ? 'Watch again' : p.count > 0 ? 'Continue' : 'Start'}
        </Link>
      </div>

      <ol className="thumbs" aria-label={`${course.title} videos`}>
        {course.lessons.map((l, i) => {
          const isDone = done.includes(l.id);
          return (
            <li key={l.id}>
              <Link to={`/lesson/${l.id}`} className="thumb">
                <span className="thumb-img">
                  <span className="thumb-play"><PlayIcon size={16} /></span>
                  {isDone && <span className="thumb-done">Done</span>}
                </span>
                <span className="thumb-title">{i + 1}. {l.title}</span>
                <span className="small">{l.minutes} min</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </article>
  );
}

export function CoursePage() {
  const { courseId } = useParams();
  const { user } = useUser();
  const course = FREE_COURSES.find((c) => c.id === courseId);
  if (!course || !user) return <Navigate to="/" replace />;

  return (
    <div className="narrow stack" style={{ gap: 20 }}>
      <Link to="/" className="row small" style={{ gap: 4 }}><BackIcon size={18} /> Home</Link>
      <div className="stack-sm">
        <span className="eyebrow">Free course · {course.lessons.length} videos</span>
        <h1 className="h1">{course.title}</h1>
        <p className="lead">{course.description}</p>
      </div>
      <ol className="list" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {course.lessons.map((l, i) => (
          <li key={l.id}>
            <Link to={`/lesson/${l.id}`} className="list-item">
              <span className="grow">
                <span className="title">{i + 1}. {l.title}</span>
                <span className="sub">{l.minutes} min{user.completedLessons.includes(l.id) ? ' · done' : ''}</span>
              </span>
              <ChevronIcon />
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function LessonPage() {
  const { lessonId = '' } = useParams();
  const found = findLesson(lessonId);
  const navigate = useNavigate();
  if (!found) return <Navigate to="/" replace />;
  const { course, lesson, index } = found;
  const upNext = course.lessons.slice(index + 1, index + 3);

  return (
    <div className="stack" style={{ gap: 20 }}>
      <p className="small no-print">
        <Link to="/">Home</Link> / <Link to={`/course/${course.id}`}>{course.title}</Link> / Video {index + 1} of {course.lessons.length}
      </p>
      <div className="split">
        <div className="wide stack">
          <div className="video">
            {lesson.videoUrl ? (
              <video src={lesson.videoUrl} controls preload="metadata" />
            ) : (
              <div className="stack-sm" style={{ alignItems: 'center' }}>
                <span className="play"><PlayIcon /></span>
                <span className="small" style={{ color: '#DDE5E1' }}>Video coming soon</span>
              </div>
            )}
          </div>
          <div className="stack-sm">
            <h1 className="h1">{lesson.title}</h1>
            <p className="lead" style={{ maxWidth: 640 }}>{lesson.summary}</p>
            <div><ReviewedBadge /></div>
          </div>
        </div>

        <div className="side stack">
          <section className="card pad stack" aria-labelledby="activity-title">
            <span className="eyebrow clay">Activity</span>
            <h2 id="activity-title" className="h2">{lesson.activity.title}</h2>
            <ol style={{ margin: 0, paddingLeft: 20, color: 'var(--ink-2)', fontSize: 15 }}>
              {lesson.activity.steps.map((s) => <li key={s}>{s}</li>)}
            </ol>
            {lesson.activity.colours && (
              <div className="row" style={{ gap: '8px 14px' }}>
                {lesson.activity.colours.map((c) => <span key={c.label} className="swatch"><i style={{ background: c.hex }} />{c.label}</span>)}
              </div>
            )}
            <button type="button" className="btn btn-primary btn-block" onClick={() => navigate(`/lesson/${lesson.id}/reflect`)}>I'm finished</button>
          </section>

          {upNext.length > 0 && (
            <section className="list" aria-label="Up next">
              <p className="eyebrow" style={{ padding: '14px 16px 4px' }}>Up next</p>
              {upNext.map((l) => (
                <Link key={l.id} to={`/lesson/${l.id}`} className="list-item" style={{ minHeight: 52 }}>
                  <span className="grow"><span className="title" style={{ fontSize: 14 }}>{l.title}</span></span>
                  <span className="small">{l.minutes} min</span>
                </Link>
              ))}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

export function ReflectPage() {
  const { lessonId = '' } = useParams();
  const { user, update } = useUser();
  const navigate = useNavigate();
  const found = findLesson(lessonId);
  if (!found || !user) return <Navigate to="/" replace />;
  const { course, lesson } = found;

  async function finish() {
    if (!user!.completedLessons.includes(lesson.id)) {
      await update({ completedLessons: [...user!.completedLessons, lesson.id] });
    }
    navigate(`/course/${course.id}`);
  }

  return (
    <div className="narrow stack" style={{ gap: 20 }}>
      <Link to={`/lesson/${lesson.id}`} className="row small no-print" style={{ gap: 4 }}><BackIcon size={18} /> Back to the video</Link>
      <div className="stack-sm">
        <span className="eyebrow">Reflection · {lesson.title}</span>
        <h1 className="h1">Well done. Take a moment to think.</h1>
      </div>
      <section className="card" style={{ padding: '4px 20px' }} aria-label="Questions">
        {lesson.questions.map((q, i) => (
          <div key={q} className="numbered">
            <b>{String(i + 1).padStart(2, '0')}</b>
            <p style={{ fontSize: 16 }}>{q}</p>
          </div>
        ))}
      </section>
      <p className="tint">You don't have to write anything. You can think, talk to someone, or draw your answers on paper.</p>
      <div className="row no-print">
        <button type="button" className="btn" style={{ flex: 1 }} onClick={() => window.print()}><PrintIcon /> Print sheet</button>
        <button type="button" className="btn btn-primary" style={{ flex: 1 }} onClick={finish}>Done</button>
      </div>
    </div>
  );
}

export function MyWork() {
  const { user } = useUser();
  if (!user) return null;
  const done = FREE_COURSES.flatMap((c) => c.lessons.filter((l) => user.completedLessons.includes(l.id)).map((l) => ({ c, l })));

  return (
    <div className="narrow stack" style={{ gap: 20 }}>
      <h1 className="h1">My work</h1>
      {done.length === 0 ? (
        <p className="lead">When you finish a video and its reflection, it will show here.</p>
      ) : (
        <div className="list">
          {done.map(({ c, l }) => (
            <Link key={l.id} to={`/lesson/${l.id}/reflect`} className="list-item">
              <span className="grow"><span className="title">{l.title}</span><span className="sub">{c.title} · {l.activity.title}</span></span>
              <ChevronIcon />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
