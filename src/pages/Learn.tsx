import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { BackIcon, ChevronIcon, PlayIcon, PrintIcon } from '../components/Icons';
import { ReviewedBadge, SignOffModal } from '../components/Notices';
import { FREE_COURSES, findLesson, type Course } from '../data/courses';
import { CHILDLINE } from '../data/helplines';
import { SITE } from '../data/site';
import { useT } from '../i18n';
import { ageGroupFor } from '../lib/types';
import { useUser } from '../state/user';

function progress(course: Course, done: string[]) {
  const count = course.lessons.filter((l) => done.includes(l.id)).length;
  const next = course.lessons.find((l) => !done.includes(l.id)) ?? course.lessons[0];
  return { count, next, pct: Math.round((count / course.lessons.length) * 100) };
}

export function Home() {
  const { user, update } = useUser();
  const { t, tx, lang } = useT();
  if (!user) return null;
  const done = user.completedLessons;
  const group = ageGroupFor(user.age);

  return (
    <div className="stack" style={{ gap: 28 }}>
      {!user.seenSignOffNotice && <SignOffModal onClose={() => update({ seenSignOffNotice: true })} />}

      <div className="stack-sm">
        <h1 className="h1">{t('home.hello', { name: user.username })}</h1>
        <div><ReviewedBadge /></div>
      </div>

      {group !== 'children' && (
        <div className="tint">
          {t(group === 'teens' ? 'home.soonTeens' : 'home.soonAdults')}
        </div>
      )}

      <section className="stack" aria-labelledby="free-title">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <h2 id="free-title" className="h2" style={{ fontSize: 22 }}>{t('home.free')}</h2>
          <span className="small">{t('home.alwaysFree')}</span>
        </div>
        {lang !== 'en' && <p className="small">{t('content.englishOnly')}</p>}
        {FREE_COURSES.map((c) => <CourseCard key={c.id} course={c} done={done} />)}
      </section>

      <div className="home-extra">
        <Link to="/support" className="green-panel">
          <span className="stack-sm" style={{ gap: 4 }}>
            <strong style={{ fontSize: 16 }}>{t('nav.support')}</strong>
            <span className="sub">{t('home.supportLine')} {t('home.perMonth', { price: SITE.priceRand })}</span>
          </span>
          <ChevronIcon />
        </Link>
        <p className="tint" style={{ fontSize: 14, display: 'flex', alignItems: 'center' }}>
          <span>{tx('home.childline', { number: <a href={`tel:${CHILDLINE.tel}`}><strong>{CHILDLINE.number}</strong></a> })}</span>
        </p>
      </div>
    </div>
  );
}

function CourseCard({ course, done }: { course: Course; done: string[] }) {
  const { t } = useT();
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
            <span className="small">{t('course.done', { done: p.count, total: course.lessons.length })}</span>
          </div>
        </div>
        <Link to={`/lesson/${p.next.id}`} className="btn btn-primary" style={{ flex: '0 0 auto' }}>
          {t(finished ? 'course.watchAgain' : p.count > 0 ? 'course.continue' : 'course.start')}
        </Link>
      </div>

      <ol className="thumbs" aria-label={t('course.videosLabel', { title: course.title })}>
        {course.lessons.map((l, i) => {
          const isDone = done.includes(l.id);
          return (
            <li key={l.id}>
              <Link to={`/lesson/${l.id}`} className="thumb">
                <span className="thumb-img">
                  <span className="thumb-play"><PlayIcon size={16} /></span>
                  {isDone && <span className="thumb-done">{t('course.doneBadge')}</span>}
                </span>
                <span className="thumb-title">{i + 1}. {l.title}</span>
                <span className="small">{t('course.min', { n: l.minutes })}</span>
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
  const { t } = useT();
  const course = FREE_COURSES.find((c) => c.id === courseId);
  if (!course || !user) return <Navigate to="/" replace />;

  return (
    <div className="narrow stack" style={{ gap: 20 }}>
      <Link to="/" className="row small" style={{ gap: 4 }}><BackIcon size={18} /> {t('nav.home')}</Link>
      <div className="stack-sm">
        <span className="eyebrow">{t('course.free', { n: course.lessons.length })}</span>
        <h1 className="h1">{course.title}</h1>
        <p className="lead">{course.description}</p>
      </div>
      <ol className="list" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {course.lessons.map((l, i) => (
          <li key={l.id}>
            <Link to={`/lesson/${l.id}`} className="list-item">
              <span className="grow">
                <span className="title">{i + 1}. {l.title}</span>
                <span className="sub">{t('course.min', { n: l.minutes })}{user.completedLessons.includes(l.id) ? ` · ${t('course.doneSuffix')}` : ''}</span>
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
  const { t } = useT();
  if (!found) return <Navigate to="/" replace />;
  const { course, lesson, index } = found;
  const upNext = course.lessons.slice(index + 1, index + 3);

  return (
    <div className="stack" style={{ gap: 20 }}>
      <p className="small no-print">
        <Link to="/">{t('nav.home')}</Link> / <Link to={`/course/${course.id}`}>{course.title}</Link> / {t('lesson.of', { i: index + 1, n: course.lessons.length })}
      </p>
      <div className="split">
        <div className="wide stack">
          <div className="video">
            {lesson.videoUrl ? (
              <video src={lesson.videoUrl} controls preload="metadata" />
            ) : (
              <div className="stack-sm" style={{ alignItems: 'center' }}>
                <span className="play"><PlayIcon /></span>
                <span className="small" style={{ color: '#DDE5E1' }}>{t('lesson.soon')}</span>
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
            <span className="eyebrow clay">{t('lesson.activity')}</span>
            <h2 id="activity-title" className="h2">{lesson.activity.title}</h2>
            <ol style={{ margin: 0, paddingLeft: 20, color: 'var(--ink-2)', fontSize: 15 }}>
              {lesson.activity.steps.map((s) => <li key={s}>{s}</li>)}
            </ol>
            {lesson.activity.colours && (
              <div className="row" style={{ gap: '8px 14px' }}>
                {lesson.activity.colours.map((c) => <span key={c.label} className="swatch"><i style={{ background: c.hex }} />{c.label}</span>)}
              </div>
            )}
            <button type="button" className="btn btn-primary btn-block" onClick={() => navigate(`/lesson/${lesson.id}/reflect`)}>{t('lesson.finished')}</button>
          </section>

          {upNext.length > 0 && (
            <section className="list" aria-label={t('lesson.upNext')}>
              <p className="eyebrow" style={{ padding: '14px 16px 4px' }}>{t('lesson.upNext')}</p>
              {upNext.map((l) => (
                <Link key={l.id} to={`/lesson/${l.id}`} className="list-item" style={{ minHeight: 52 }}>
                  <span className="grow"><span className="title" style={{ fontSize: 14 }}>{l.title}</span></span>
                  <span className="small">{t('course.min', { n: l.minutes })}</span>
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
  const { t } = useT();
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
      <Link to={`/lesson/${lesson.id}`} className="row small no-print" style={{ gap: 4 }}><BackIcon size={18} /> {t('reflect.back')}</Link>
      <div className="stack-sm">
        <span className="eyebrow">{t('reflect.label', { title: lesson.title })}</span>
        <h1 className="h1">{t('reflect.title')}</h1>
      </div>
      <section className="card" style={{ padding: '4px 20px' }} aria-label={t('reflect.questions')}>
        {lesson.questions.map((q, i) => (
          <div key={q} className="numbered">
            <b>{String(i + 1).padStart(2, '0')}</b>
            <p style={{ fontSize: 16 }}>{q}</p>
          </div>
        ))}
      </section>
      <p className="tint">{t('reflect.tip')}</p>
      <div className="row no-print">
        <button type="button" className="btn" style={{ flex: 1 }} onClick={() => window.print()}><PrintIcon /> {t('reflect.print')}</button>
        <button type="button" className="btn btn-primary" style={{ flex: 1 }} onClick={finish}>{t('reflect.done')}</button>
      </div>
    </div>
  );
}

export function MySessions() {
  const { user } = useUser();
  const { t } = useT();
  if (!user) return null;
  const done = FREE_COURSES.flatMap((c) => c.lessons.filter((l) => user.completedLessons.includes(l.id)).map((l) => ({ c, l })));

  return (
    <div className="narrow stack" style={{ gap: 20 }}>
      <h1 className="h1">{t('nav.sessions')}</h1>
      {done.length === 0 ? (
        <p className="lead">{t('mywork.empty')}</p>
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
