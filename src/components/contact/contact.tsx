import { Form, Card } from "@/components";
import Link from "next/link";
import { links } from "./data";

const Contact = () => {
  return (
    <article>
      <Form />
      <section>
        {links.map((item) => (
          <Card key={item.id} variant="link">
            <h2>{item.header}</h2>
            <Link
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          </Card>
        ))}
      </section>
    </article>
  );
};

export default Contact;
