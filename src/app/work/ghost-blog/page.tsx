import ActionLink from "@/components/motion/ActionLink";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import StudioFooter from "@/components/StudioFooter";
import { Arrow } from "@/components/StudioLinks";
import RecoveryDemo from "@/components/RecoveryDemo";
import { CASE_PATH } from "@/lib/seo";

const article =
  "https://blog.shivaraj110.com/post/rearchitecting-ai-content-pipeline-bullmq-redis-websockets";
const title = "Ghost.blog — Live progress for AI articles without polling";
const description =
  "Ghost.blog generates articles in the background, sends progress updates to editors and can resume a job from its last saved stage.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: CASE_PATH },
  openGraph: {
    title,
    description,
    url: CASE_PATH,
    type: "article",
    siteName: "TermDX",
  },
  twitter: {
    title,
    description,
    card: "summary_large_image",
    images: [CASE_PATH + "/opengraph-image.png"],
  },
};

export default function GhostBlog() {
  return (
    <div className="studio">
      <Nav current="work" />
      <main>
        <article className="story">
          <header>
            <div className="studio-wrap">
              <ActionLink href="/#work" className="back">
                <Arrow angle={180} /> Back to the studio
              </ActionLink>
              <div className="story-cover">
                <div>
                  <span className="studio-label">
                    Engineering case study &nbsp; / &nbsp; Ghost.blog (EMP0)
                  </span>
                  <h1>Live progress without constant polling.</h1>
                  <p>
                    The browser sometimes sent{" "}
                    <strong>more than 10 requests per second</strong> just to
                    check on an article. Ghost.blog now generates articles in
                    the background and sends editors an update when a stage
                    changes.
                  </p>
                  <dl className="story-summary">
                    <div>
                      <dt>Problem</dt>
                      <dd>
                        Article generation timed out midway, and the browser
                        checked status more than 10 times a second.
                      </dd>
                    </div>
                    <div>
                      <dt>What we built</dt>
                      <dd>
                        A background pipeline that saves each stage and sends
                        editors live updates.
                      </dd>
                    </div>
                    <div>
                      <dt>Result</dt>
                      <dd>
                        A Vercel SaaS template became a real SaaS product with
                        paying users. Long AI calls now finish after the
                        request ends, editors see progress live, and failed
                        jobs resume from the last saved stage.
                      </dd>
                    </div>
                  </dl>
                </div>
                <div className="ghost-art" aria-hidden="true" />
              </div>
            </div>
          </header>
          <div className="studio-wrap chapters">
            <section className="studio-split">
              <div>
                <span className="studio-label">01 / The problem</span>
                <h2>Why generation timed out</h2>
              </div>
              <div>
                <p>
                  Ghost.blog helps editors create articles for WordPress.
                  Originally, the Next.js app ran several AI calls during a
                  single web request. If those calls took longer than the
                  hosting platform allowed, generation could stop mid-article.
                </p>
                <p>
                  Meanwhile, the browser repeatedly asked the server for the
                  article’s status. A slow stage could return the same answer
                  over and over.
                </p>
              </div>
            </section>
            <section className="studio-split">
              <div>
                <span className="studio-label">02 / Execution</span>
                <h2>How generation moved into the background</h2>
              </div>
              <div>
                <p>
                  While working at Ghost.blog, Shivaraj moved the AI calls to
                  dedicated workers. Next.js can now respond as soon as it
                  queues the job. The worker can keep generating the article
                  after that request ends.
                </p>
                <ol className="pipeline">
                  <li>
                    <strong>Next.js</strong>Accept the editor’s request.
                  </li>
                  <li>
                    <strong>BullMQ</strong>Queue a job with a unique ID.
                  </li>
                  <li>
                    <strong>Worker</strong>Run each stage and save progress in
                    Redis.
                  </li>
                  <li>
                    <strong>PostgreSQL</strong>Store the finished article.
                  </li>
                </ol>
                <p>
                  Each job has its own ID. When several articles are being
                  generated at once, engineers can look up the last recorded
                  stage for a specific article.
                </p>
              </div>
            </section>
            <section className="studio-split">
              <div>
                <span className="studio-label">03 / Recovery</span>
                <h2>What happens on a retry?</h2>
              </div>
              <div>
                <p>
                  In this example, five stages finish before the sixth fails. On
                  retry, the worker checks Redis and skips the five stages
                  marked complete. It can start at step six.
                </p>
                <RecoveryDemo />
                <p>
                  A retry can still repeat an AI call. If the worker crashes
                  after it gets a response but before it saves the checkpoint,
                  it has no record that the call succeeded.
                </p>
              </div>
            </section>
            <section className="studio-split">
              <div>
                <span className="studio-label">04 / Feedback</span>
                <h2>How editors get updates</h2>
              </div>
              <div>
                <p>
                  When a stage changes, the worker updates the job state and
                  publishes an event through Redis Pub/Sub. A WebSocket service
                  subscribes to those events and forwards each update to the
                  connected editor.
                </p>
                <p>
                  Redis Pub/Sub won’t replay messages missed during a
                  disconnect. The application can still check the job’s saved
                  progress in Redis.
                </p>
              </div>
            </section>
            <section className="studio-split">
              <div>
                <span className="studio-label">05 / Outcome</span>
                <h2>What changed?</h2>
              </div>
              <div>
                <p>
                  A long AI call can now continue after the web request ends.
                  Editors see progress as the job advances, and the browser no
                  longer polls for status. If a job fails, the worker can reuse
                  the stages it has already saved.
                </p>
                <ActionLink
                  className="text-link"
                  href={article}
                  target="_blank"
                  rel="noreferrer"
                >
                  Shivaraj’s original write-up <Arrow />
                </ActionLink>
              </div>
            </section>
          </div>
        </article>
      </main>
      <StudioFooter />
    </div>
  );
}
