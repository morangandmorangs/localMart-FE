import { APP_LINKS } from "../../config/apps";
import { ArrowRightIcon, CalendarIcon, GiftIcon, SparkleIcon } from "./Icons";
import { Tag } from "./Tag";

/** All three are Customer App features, so every link here opens the app on
 *  Google Play. */
const PLANS = [
  { name: "Daily Ration + Wallet", Icon: CalendarIcon },
  { name: "Occasional Order", Icon: GiftIcon },
];

/** Hero card beside the shop tiles: the AI diet planner and the two plans,
 *  each sending the shopper to the Customer App. */
export function PlanSmarter() {
  return (
    <section className='lm-smarter' aria-labelledby='lm-smarter-title'>
      <div className='lm-smarter__head'>
        <h2 className='lm-card-title' id='lm-smarter-title'>
          Plan smarter
        </h2>
        <Tag tone='plan'>AI + PLANNING</Tag>
      </div>

      <a
        className='lm-smarter__ai'
        href={APP_LINKS.customer}
        target='_blank'
        rel='noopener noreferrer'
        aria-label='AI Diet Planner, in the Local Mart Customer App'
      >
        <span className='lm-smarter__ai-mark'>
          <SparkleIcon />
        </span>
        <span className='lm-smarter__ai-body'>
          <span className='lm-smarter__ai-title'>
            AI Diet Planner <Tag tone='mint'>AI</Tag>
          </span>
          <span className='lm-smarter__ai-text'>
            Upload a diet plan, get a ready-to-order list
          </span>
        </span>
        <ArrowRightIcon className='lm-smarter__ai-arrow' />
      </a>

      <ul className='lm-smarter__plans'>
        {PLANS.map(({ name, Icon }) => (
          <li key={name}>
            <a
              className='lm-smarter__plan'
              href={APP_LINKS.customer}
              target='_blank'
              rel='noopener noreferrer'
              aria-label={`${name}, in the Local Mart Customer App`}
            >
              <span className='lm-smarter__plan-top'>
                <Icon className='lm-smarter__plan-icon' />
                <Tag tone='plan'>PLAN</Tag>
              </span>
              <span className='lm-smarter__plan-name'>{name}</span>
            </a>
          </li>
        ))}
      </ul>

      <p className='lm-smarter__note'>In the Local Mart Customer App on Google Play</p>
    </section>
  );
}
