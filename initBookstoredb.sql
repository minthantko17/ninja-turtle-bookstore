GRANT ALL PRIVILEGES ON bookstoredb.* TO 'ninjaturtle'@'%';
FLUSH PRIVILEGES;
CREATE DATABASE if not exists bookstoredb;
use bookstoredb;

CREATE TABLE If not exists categories (
    category_id   INT AUTO_INCREMENT PRIMARY KEY,
    name          VARCHAR(100) NOT NULL UNIQUE,
    description   TEXT
);

CREATE TABLE if not exists books (
    book_id          INT AUTO_INCREMENT PRIMARY KEY,
    title           VARCHAR(255) NOT NULL,
    author          VARCHAR(255) NOT NULL,
    stock           INT NOT NULL DEFAULT 0,
    descriptions     TEXT,
    image_url       VARCHAR(255),
    page_count      INT NOT NULL CHECK (page_count > 0),
    isbn            VARCHAR(20) UNIQUE NOT NULL,
    dimension       VARCHAR(50),
    languages        VARCHAR(50) NOT NULL,
    publisher       VARCHAR(255),
    publication_date DATE,
    soft_new_price  DECIMAL(10,2),
    soft_used_price DECIMAL(10,2),
    hard_new_price  DECIMAL(10,2),
    hard_used_price DECIMAL(10,2),
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    bookOfTheWeek boolean default false
);


CREATE TABLE if not exists book_categories (
    book_id      INT,
    category_id  INT,
    PRIMARY KEY (book_id, category_id),
    FOREIGN KEY (book_id) REFERENCES books(book_id) ON DELETE CASCADE,
    FOREIGN KEY (category_id) REFERENCES categories(category_id) ON DELETE CASCADE
);

CREATE TABLE if not exists users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(30) NOT NULL UNIQUE,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(255) NULL,
    last_name VARCHAR(255) NULL,
	address varchar(255) NULL,
	country varchar(255) NULL,
	province varchar(255) NULL,
	district varchar(255) NULL,
	subdistrict varchar(255) NULL,
    phone VARCHAR(30) NULL,
    postcode varchar(10) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE if not exists cartItems(
  id INT auto_increment primary key,
  user_id int not null,
  book_id int not null,
  quantity int not null default 1,
  book_type varchar(30) not null,
  is_selected boolean default true,
  unique(user_id,book_id,book_type),
  foreign key (user_id) references users(id) on delete cascade,
  foreign key(book_id) references books(book_id) on delete cascade,
  created_at timestamp default current_timestamp
  );
  
  CREATE TABLE if not exists discounts (
    discount_id int auto_increment PRIMARY KEY,
    discount_percentage DECIMAL(5,2) NOT NULL,
    book_id  INT unique NULL,
    category_id INT unique NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL ,
    FOREIGN KEY (book_id) REFERENCES books(book_id) ON DELETE CASCADE,
    FOREIGN KEY (category_id) REFERENCES categories(category_id) ON DELETE CASCADE
);

CREATE TABLE staff (
    staff_id      INT AUTO_INCREMENT PRIMARY KEY,
    name         VARCHAR(100) NOT NULL,
    role         ENUM('admin', 'staff') NOT NULL,
    email        VARCHAR(100) UNIQUE NOT NULL,
    password     VARCHAR(255) NOT NULL,
    phone        VARCHAR(20),
    created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);


INSERT INTO categories (name, description)
VALUES 
    ('Comedy', 'Books that are humorous and entertaining'),
    ('FamilyAndChildren', 'Books suitable for families and children'),
    ('Education', 'Books related to learning and academics'),
    ('Health', 'Books on health, wellness, and medicine'),
    ('History', 'Books about historical events and figures'),
    ('Horror', 'Books that evoke fear and suspense'),
    ('Mystery', 'Books focused on crime, investigations, and puzzles'),
    ('Romance', 'Books about love and relationships');


-- insert comedy books
INSERT INTO books (title, author, stock, descriptions, image_url, page_count, isbn, dimension, languages, publisher, publication_date, soft_new_price, soft_used_price, hard_new_price, hard_used_price)
VALUES
('Good Omens', 'Neil Gaiman & Terry Pratchett', 10, 'Good Omens is a comedic fantasy novel that tells the story of the unlikely partnership between Aziraphale, an angel, and Crowley, a demon, who have both grown quite fond of Earth and its human inhabitants. When they discover that the Antichrist has been misplaced and that the end of the world is imminent, they must work together to prevent the apocalypse. The novel is filled with witty humor, delightful satire, and a cast of quirky characters, including the Four Horsemen of the Apocalypse, a group of witch hunters, and a young boy who unknowingly holds the fate of the world in his hands. Gaiman and Pratchett seamlessly blend their distinct storytelling styles, creating a narrative that is both hilarious and thought-provoking. The novel explores themes of good versus evil, free will, and the absurdity of bureaucracy, all while keeping the reader thoroughly entertained. It has been praised for its sharp writing, clever plot, and unforgettable characters. Whether you are a fan of fantasy, comedy, or just a well-told story, Good Omens is a must-read.', 'goodOmens.jpg', 432, '9780060853983', '8.0 x 5.3 x 1.1 in', 'English', 'HarperTorch', '2006-11-28', 12.99, 8.99, 20.99, 15.99),

('The Hitchhiker’s Guide to the Galaxy', 'Douglas Adams', 12, 'The Hitchhiker’s Guide to the Galaxy follows the adventures of Arthur Dent, an ordinary Englishman who is suddenly thrust into a wild journey through space just moments before Earth is demolished to make way for an intergalactic highway. With his eccentric friend Ford Prefect, who turns out to be an alien travel writer for a book called The Hitchhiker’s Guide to the Galaxy, Arthur navigates a universe filled with absurdity, peculiar aliens, and bureaucratic chaos. Along the way, they meet a depressed robot named Marvin, the two-headed Galactic President Zaphod Beeblebrox, and Trillian, the only other human left from Earth. The novel is packed with sharp humor, clever satire, and whimsical observations about the universe. Adams expertly pokes fun at the meaningless complexities of life while delivering a fast-paced and thoroughly enjoyable read. The book has since become a cult classic, spawning sequels, radio dramas, TV adaptations, and even a feature film. If you enjoy sci-fi infused with ridiculous humor and existential musings, this book is a perfect pick.', 'hitchhiker.jpg', 224, '9780345391803', '7.9 x 5.2 x 0.6 in', 'English', 'Del Rey', '1995-09-27', 10.99, 6.99, 18.99, 14.99),

('Me Talk Pretty One Day', 'David Sedaris', 15, 'David Sedaris, one of the most beloved humorists of our time, delivers a hilarious collection of essays in Me Talk Pretty One Day. The book is split into two parts, with the first focusing on his upbringing in North Carolina and his quirky, dysfunctional family. Sedaris humorously recounts his childhood speech therapy struggles, his father’s obsession with jazz, and his experiences navigating social awkwardness. The second part of the book shifts to his life in France, where he embarks on a painfully funny attempt to learn French. His misadventures with language barriers, cultural misunderstandings, and eccentric language teachers provide endless comedic moments. Sedaris has a unique ability to find humor in everyday situations, and his sharp observations make even the most mundane moments laugh-out-loud funny. Through self-deprecating humor and keen wit, he presents stories that are both ridiculous and deeply relatable. Me Talk Pretty One Day is an absolute treat for those who enjoy sharp storytelling and humorous reflections on life’s absurdities.', 'pretty.jpg', 272, '9780316776967', '8.2 x 5.5 x 0.8 in', 'English', 'Back Bay Books', '2000-06-05', 11.99, 7.99, 19.99, 14.49),

('A Confederacy of Dunces', 'John Kennedy Toole', 8, 'A Confederacy of Dunces is a Pulitzer Prize-winning novel that follows the misadventures of Ignatius J. Reilly, an overweight, eccentric, and highly opinionated intellectual living in 1960s New Orleans. Ignatius, who lives with his overbearing mother, spends his days railing against modern society and its perceived failings. When his mother forces him to get a job after a minor car accident, he embarks on a series of disastrous employment attempts, including working at a pants factory and a hot dog stand. His exaggerated arrogance, old-fashioned worldview, and complete lack of self-awareness make for a hilariously unpredictable journey. The novel is filled with colorful characters, from a flamboyant nightclub owner to a bumbling police officer, all contributing to the book’s chaotic and comedic atmosphere. Toole’s brilliant storytelling captures the absurdity of human nature, and his sharp social satire makes this book a literary treasure.', 'confederacy.jpg', 416, '9780802130204', '8.0 x 5.3 x 1.1 in', 'English', 'Grove Press', '1994-11-01', 13.99, 9.49, 21.99, 16.99),

('Catch-22', 'Joseph Heller', 9, 'Catch-22 is a darkly comedic satirical novel set during World War II, following the experiences of Captain John Yossarian, a U.S. Army Air Forces bombardier. Yossarian is caught in the absurd and paradoxical rules of military bureaucracy, particularly the infamous Catch-22 rule, which states that a soldier can be declared insane and relieved from combat duty only if he voluntarily requests it—but making such a request proves he is sane. The novel is filled with an eccentric cast of characters, including the overly ambitious Colonel Cathcart, the ruthless capitalist Milo Minderbinder, and the tragically naive Chaplain Tappman. Heller’s nonlinear storytelling and circular logic create a chaotic but brilliant narrative that highlights the absurdity of war, the insanity of authority, and the struggle for personal freedom. The novel is widely regarded as one of the greatest satirical works of modern literature and remains a powerful commentary on the illogical nature of human institutions.', 'catch.jpg', 453, '9781451626650', '8.3 x 5.4 x 1.2 in', 'English', 'Simon & Schuster', '2011-04-05', 14.99, 10.99, 22.99, 17.99),

('Bridget Jones’s Diary', 'Helen Fielding', 14, 'Bridget Jones’s Diary is a humorous and charming novel that follows the diary of Bridget Jones, a thirty-something single woman navigating life, love, and self-improvement in London. Bridget records her daily struggles with weight loss, smoking, and finding the right man while dealing with an overbearing mother and a chaotic social life. Her hilarious and often self-deprecating inner monologue makes her an incredibly relatable and lovable character. The novel is filled with witty observations about relationships, workplace drama, and the pressure society places on women. Inspired by Jane Austen’s Pride and Prejudice, Bridget finds herself torn between two suitors—the charming but unreliable Daniel Cleaver and the reserved but kind Mark Darcy. Fielding’s sharp wit and engaging storytelling make this book a delightful read, blending humor, romance, and social commentary into a modern classic.', 'bridget.jpg', 271, '9780140280098', '7.8 x 5.1 x 0.7 in', 'English', 'Penguin Books', '1998-05-28', 9.99, 6.99, 17.99, 13.99),

('Lamb: The Gospel According to Biff, Christ’s Childhood Pal', 'Christopher Moore', 10, 'Lamb: The Gospel According to Biff is a hilariously irreverent novel that imagines the untold story of Jesus’ early years, as narrated by his childhood best friend, Biff. The novel follows young Joshua (Jesus) and Biff as they travel the ancient world, learning from wise men and encountering various challenges along the way. Filled with sharp humor, witty dialogue, and a surprisingly heartfelt exploration of friendship and faith, Christopher Moore crafts a story that is both comical and deeply thought-provoking. While the novel does not shy away from poking fun at religious and historical elements, it also offers a touching look at the humanity of Jesus and the bond between two lifelong friends. Moore’s signature style of blending humor with meaningful themes makes this book a standout in modern comic fiction.', 'lamb.jpg', 432, '9780061438592', '8.4 x 5.4 x 1.0 in', 'English', 'Harper Perennial', '2007-05-22', 13.49, 9.49, 20.99, 16.99),

('Where’d You Go, Bernadette', 'Maria Semple', 11, 'Where’d You Go, Bernadette is a witty and satirical novel that tells the story of Bernadette Fox, a brilliant but eccentric architect who mysteriously disappears, leaving her teenage daughter, Bee, to uncover the truth. Told through a series of emails, letters, and FBI documents, the novel pieces together Bernadette’s life, her struggles with social anxiety, her clashes with Seattle’s elite, and her unconventional parenting style. Maria Semple expertly blends humor with emotional depth, creating a story that is both hilarious and heartfelt. Bernadette’s sharp wit and disdain for modern society make her a fascinating protagonist, while Bee’s determination to find her mother adds a layer of emotional complexity. The novel is a sharp critique of societal expectations, suburban life, and the pressures of motherhood, all wrapped up in a wildly entertaining and unpredictable mystery.', 'bernad.jpg', 330, '9780316204262', '8.0 x 5.3 x 0.9 in', 'English', 'Back Bay Books', '2013-04-02', 12.99, 8.99, 19.99, 15.49),

('The 100-Year-Old Man Who Climbed Out the Window and Disappeared', 'Jonas Jonasson', 13, 'The 100-Year-Old Man Who Climbed Out the Window and Disappeared is an absurd and highly entertaining novel about Allan Karlsson, a centenarian who escapes from his nursing home just before his birthday party and embarks on an unexpected adventure. As he journeys across Sweden, he becomes entangled in a series of hilarious misadventures involving criminals, a suitcase full of money, and an incompetent police force. Alongside his current escapades, the novel flashes back to Allan’s long and extraordinary life, during which he unwittingly influenced major historical events, including the Manhattan Project and the Cold War. Jonas Jonasson’s storytelling is filled with dry wit, quirky characters, and a delightfully absurd sense of humor. The novel is a testament to the unpredictability of life and the joy of embracing adventure at any age.', 'window.jpg', 400, '9781401324643', '8.1 x 5.4 x 1.1 in', 'English', 'Hyperion', '2012-09-11', 13.99, 9.99, 21.99, 16.99),

('My Family and Other Animals', 'Gerald Durrell', 10, 'My Family and Other Animals is a comedic memoir that recounts Gerald Durrell’s childhood experiences on the Greek island of Corfu in the 1930s. Durrell, a budding naturalist, vividly describes the island’s rich wildlife, eccentric locals, and, most importantly, his wildly unconventional family. His mother is a well-meaning but slightly oblivious widow, his eldest brother, Larry, is a pompous intellectual, and his siblings are equally peculiar in their own ways. The book is filled with humorous anecdotes, from encounters with exotic animals to chaotic family disputes. Durrell’s witty and descriptive prose brings Corfu to life, making it feel like a paradise teeming with absurdity and wonder. The novel is not just a hilarious family portrait but also a celebration of nature and curiosity, offering a delightful mix of humor and nostalgia.', 'animal.jpg', 320, '9780142004418', '8.0 x 5.2 x 0.9 in', 'English', 'Penguin Books', '2004-08-31', 11.99, 7.99, 18.99, 14.49),

('The Princess Bride', 'William Goldman', 10, 
'The Princess Bride is a whimsical fantasy novel that blends adventure, romance, and comedy in a story filled with memorable characters and quotable lines. It follows the tale of Westley, a young farm boy turned dashing hero, who must rescue his true love, Princess Buttercup, from an unwanted marriage to Prince Humperdinck. Along the way, they are pursued by a host of colorful villains, including the intelligent Sicilian, Vizzini, the giant Fezzik, and the skilled swordsman Inigo Montoya, who seeks revenge for his father’s murder. Goldman’s masterful narration, filled with humor, satire, and twists, makes this a classic that has been beloved by readers and adapted into a cult-hit film.', 
'Princess.jpg', 400, '9780156035219', '8.0 x 5.3 x 1.2 in', 'English', 'Harcourt', '2003-02-04', 13.99, 9.99, 21.99, 16.99),
('The Unlikely Pilgrimage of Harold Fry', 'Rachel Joyce', 8, 
'Harold Fry, a retired Englishman, embarks on a spontaneous journey across the country to visit an old friend, Queenie, who is dying in a hospice. This quirky, touching, and darkly humorous novel takes us through Harold’s strange and enlightening pilgrimage, revealing the complexities of his past, his relationship with his wife Maureen, and the absurdity of life’s little moments. What starts as a ridiculous notion soon turns into a soul-searching journey that changes Harold—and everyone around him—in unexpected ways. Joyce’s witty yet tender storytelling touches on themes of redemption, love, and second chances, all while maintaining a comedic edge.', 
'Harold.jpg', 396, '9780812984588', '7.8 x 5.2 x 0.9 in', 'English', 'Random House', '2012-05-01', 14.49, 10.49, 21.49, 17.49),
('The Rosie Effect', 'Graeme Simsion', 11, 
'In The Rosie Effect, the sequel to The Rosie Project, Don Tillman and Rosie are now married and facing the trials and tribulations of life after marriage. Rosie, who has her own career ambitions and social challenges, is pregnant with their child, which throws Don into his own brand of hilariously awkward adjustments. His usual rational, calculated approach to life doesn’t exactly work in his new role as a husband and soon-to-be father, but that’s what makes this novel so delightfully funny and endearing. Simsion continues to deliver with his unique blend of humor and charm as Don navigates the unexpected chaos of family life.', 
'RosieEffect.jpg', 372, '9781476729084', '8.2 x 5.3 x 1.1 in', 'English', 'Simon & Schuster', '2014-01-28', 13.99, 9.99, 19.99, 16.49),
('Eleanor Oliphant Is Completely Fine', 'Gail Honeyman', 9, 
'Eleanor Oliphant Is Completely Fine is a witty and heartwarming novel about Eleanor, a socially awkward and solitary woman who lives a regimented, routine life in Glasgow. Her quirky behavior and odd remarks make her an outsider at work and in society, but she is content with her alone time. That is, until she starts to open up to the people around her, including Raymond, a colleague who becomes her first true friend. As Eleanor navigates the complexities of human connection, she begins to realize that perhaps her past—and her outlook on life—needs some rethinking. A perfect mix of humor, introspection, and emotional depth.', 
'Eleanor.jpg', 390, '9780735220760', '7.8 x 5.3 x 1.2 in', 'English', 'Pamela Dorman Books', '2017-05-18', 15.99, 10.99, 22.99, 18.99),
('Fool', 'Christopher Moore', 7, 
'Fool is a riotous reimagining of Shakespeare’s King Lear through the eyes of the play’s court jester, Pocket. Pocket is an intelligent, cunning, and funny character who is more than just a fool—he is the one character who can see through the absurdity of the royal family and the court’s machinations. Through his eyes, we get a comic and satirical look at the tragic events unfolding around Lear and his daughters. Moore’s witty take on Shakespeare’s classic play brings humor, bawdy jokes, and unexpected twists to a story of power, family, and betrayal. A must-read for fans of historical fiction with a comedic twist.', 
'Fool.jpg', 432, '9780061767813', '8.0 x 5.3 x 1.3 in', 'English', 'William Morrow', '2009-06-23', 14.99, 10.99, 21.99, 17.99);


 -- insert family and children
 
 INSERT INTO books (title, author, stock, descriptions, image_url, page_count, isbn, dimension, languages, publisher, publication_date, soft_new_price, soft_used_price, hard_new_price, hard_used_price)
VALUES
('Charlotte’s Web', 'E.B. White', 10, 
'Charlotte’s Web is a heartwarming story about a young girl named Fern and her pet pig, Wilbur. When Wilbur is sold to a nearby farm, Fern is heartbroken, but Wilbur soon makes a new friend in Charlotte, a wise and kind-hearted spider who lives in the barn. Charlotte is determined to save Wilbur from the slaughterhouse, and she uses her web to write messages that attract attention and create a miracle. The themes of friendship, loyalty, and the cycle of life are explored in a way that resonates with both children and adults. It’s a timeless story about compassion, selflessness, and the bonds of love.', 
'charlottesweb.jpg', 192, '9780064400558', '7.5 x 5.3 x 0.6 in', 'English', 'HarperCollins', '1952-10-15', 6.99, 4.99, 12.99, 9.99),
('The Lion, the Witch and the Wardrobe', 'C.S. Lewis', 12, 
'The Lion, the Witch and the Wardrobe is the first book in C.S. Lewis’s beloved Narnia series. It tells the story of four children—Peter, Susan, Edmund, and Lucy—who are sent to the countryside during World War II. There, they discover a magical wardrobe that leads to the land of Narnia, a world ruled by the evil White Witch. With the help of the noble lion Aslan, the children embark on an adventure to free Narnia from the Witch’s rule. Themes of bravery, sacrifice, and good vs. evil resonate throughout the story, making it an unforgettable read for young and old alike.', 
'lionwitchwardrobe.jpg', 208, '9780064471046', '7.8 x 5.3 x 0.6 in', 'English', 'HarperCollins', '1950-10-16', 7.99, 5.99, 14.99, 11.99),
('Winnie-the-Pooh', 'A.A. Milne', 15, 
'Winnie-the-Pooh is a classic children’s book that tells the adventures of a lovable bear and his friends in the Hundred Acre Wood. The story introduces readers to Pooh, Piglet, Eeyore, Tigger, and Christopher Robin, who share in adventures that explore friendship, kindness, and the simple joys of life. The book is filled with gentle humor and timeless wisdom, making it a favorite of both children and adults. A.A. Milne’s charming storytelling and E.H. Shepard’s delightful illustrations bring this magical world to life, offering a perfect escape for readers of all ages.', 
'winniethepooh.jpg', 160, '9780525457232', '7.5 x 5.0 x 0.5 in', 'English', 'Dutton Books', '1926-10-14', 8.99, 6.99, 13.99, 10.99),
('Matilda', 'Roald Dahl', 18, 
'Matilda is a brilliant young girl with a love for reading, but she is constantly mistreated by her neglectful parents and cruel headmistress, Miss Trunchbull. Despite her challenging circumstances, Matilda discovers she has extraordinary telekinetic powers. She befriends her kind teacher Miss Honey, and together they confront Miss Trunchbull to bring justice and happiness to their school. This beloved story by Roald Dahl celebrates the power of kindness, intelligence, and the importance of standing up for what is right. With its whimsical humor and clever characters, Matilda has become a cherished classic for children and families.', 
'matilda.jpg', 240, '9780142410370', '7.7 x 5.1 x 0.7 in', 'English', 'Puffin Books', '1988-09-01', 9.99, 7.99, 15.99, 12.99),
('Harry Potter and the Sorcerer’s Stone', 'J.K. Rowling', 20, 
'Harry Potter and the Sorcerer’s Stone is the magical start to the globally famous Harry Potter series. The book introduces Harry, an ordinary boy who discovers on his 11th birthday that he is a wizard. He attends Hogwarts School of Witchcraft and Wizardry, where he makes new friends and uncovers dark secrets surrounding his past. Throughout his first year at Hogwarts, Harry faces challenges, learns about friendship, and comes to terms with his identity. With elements of magic, mystery, and adventure, this book has captivated readers of all ages, making Harry Potter an enduring cultural phenomenon.', 
'harrypotter1.jpg', 320, '9780590353427', '8.0 x 5.3 x 0.9 in', 'English', 'Scholastic', '1997-09-01', 12.99, 9.99, 19.99, 15.99),

('The Very Hungry Caterpillar', 'Eric Carle', 15, 
'The Very Hungry Caterpillar is a delightful children’s book that tells the story of a small caterpillar who hatches from an egg and embarks on a journey of discovery as he eats his way through a variety of foods. Starting with a single apple on Monday and continuing through an array of fruits and treats each day of the week, the caterpillar’s insatiable appetite leads him to discover not only the joys of eating but also the importance of moderation. As he munches through strawberries, plums, and chocolate cake, young readers learn about counting and the days of the week in a fun and engaging way. The book culminates in a beautiful transformation as the caterpillar builds a cocoon around himself and eventually emerges as a stunning butterfly. Eric Carle’s vibrant illustrations and simple yet engaging text create an interactive reading experience that captivates children and encourages them to explore their own imaginations. This timeless classic is not just a story about food; it also introduces children to concepts such as growth and change in nature. The Very Hungry Caterpillar has been cherished by generations of readers for its educational value and heartwarming narrative that resonates with both children and adults alike.', 
'hungrycaterpillar.jpg', 26, '9780399226908', '7.0 x 5.0 x 0.4 in', 'English', 'Philomel Books', '1969-03-01', 7.99, 5.99, 12.99, 9.99),

('Where the Wild Things Are', 'Maurice Sendak', 12, 
'Where the Wild Things Are is a beloved story that follows Max, a young boy who is sent to bed without supper after causing mischief at home. In his imagination, Max sails away to an island inhabited by wild creatures known as the Wild Things. These creatures are fierce and intimidating at first but soon accept Max as their king when he tames them with a magic trick. However, as Max revels in his newfound power and freedom among the Wild Things, he begins to feel lonely and longs for home. The story beautifully captures the complexity of childhood emotions—joyful adventure mixed with feelings of loneliness and longing for comfort. Maurice Sendak’s stunning illustrations bring Max’s journey to life as he navigates through themes of imagination, adventure, and the comfort of family. The book has garnered critical acclaim for its ability to resonate with both children and adults alike. It encourages readers to embrace their creativity while also recognizing the importance of love and belonging in their lives. This timeless tale captures the wonder of childhood and has been a favorite for generations of readers.', 
'wildthings.jpg', 48, '9780060254926', '10.3 x 8.1 x 0.4 in', 'English', 'HarperCollins', '1963-10-16', 9.99, 6.99, 14.99, 11.99),

('Goodnight Moon', 'Margaret Wise Brown', 20,
'Goodnight Moon is a gentle bedtime story that takes readers through a quiet room as a little bunny says goodnight to everything he sees—from the moon to his favorite toys to the soft red chair in the corner. The rhythmic text creates a soothing atmosphere that helps children wind down before bed while fostering a sense of security and comfort in their surroundings. Margaret Wise Brown’s timeless classic explores themes of routine and tranquility while encouraging young readers to appreciate the small details in their lives before drifting off to sleep. The illustrations by Clement Hurd complement the text beautifully with soft colors that evoke warmth and peace throughout the pages. This book has become an essential part of bedtime rituals for families around the world due to its universal appeal and enduring charm that resonates with both children and parents alike.', 
'goodnightmoon.jpg', 32, '9780694003617', '8.0 x 6.0 x 0.4 in', 'English', 'HarperCollins', '1947-09-03', 6.99, 4.99, 11.99, 8.99),

('The Tale of Peter Rabbit', 'Beatrix Potter', 18,
'The Tale of Peter Rabbit follows the mischievous adventures of Peter Rabbit as he disobeys his mother’s warnings about venturing into Mr. McGregor’s garden to eat vegetables without permission. When Peter sneaks into the garden for a feast on delicious carrots and radishes, he soon finds himself in trouble when Mr. McGregor spots him! This charming story teaches valuable lessons about obedience and consequences while enchanting readers with its beautiful watercolor illustrations and endearing characters that have become iconic over time. As Peter attempts to escape from Mr. McGregor’s clutches through various escapades filled with excitement and danger, children learn about bravery and resourcefulness in challenging situations while also understanding that actions have consequences—an important lesson for young minds! Beatrix Potter’s classic tale has captivated children for over a century with its timeless themes of curiosity and adventure.', 
'peterabbit.jpg', 72, '9780723247706', '7.5 x 5.0 x 0.5 in', 'English', 'Frederick Warne & Co.', '1902-09-02', 8.99, 6.49, 13.99, 10.49),

('Pippi Longstocking', 'Astrid Lindgren', 14,
'Pippi Longstocking is an adventurous girl known for her bright red hair styled in two braids who lives alone in her quirky house called Villa Villekulla with her horse named Lilla Gubben and her monkey named Mr. Nilsson while her father sails the seas as a pirate captain! Pippi is incredibly strong—stronger than any adult—and possesses an extraordinary imagination that leads her into whimsical adventures alongside her friends Tommy and Annika who live nearby! Pippi defies traditional norms by being fiercely independent; she doesn’t follow rules or conform to societal expectations which makes her character relatable for many young readers seeking empowerment through self-expression! Astrid Lindgren’s beloved character celebrates individuality while inspiring readers to embrace their uniqueness in this timeless classic filled with humor and heartwarming moments that resonate across generations.', 
'pippilongstocking.jpg', 224, '9780142402498', '7.8 x 5.1 x 0.7 in', 'English', 'Puffin Books', '1950-01-01', 9.99, 7.49, 15.99, 12.49),

('The Snowy Day', 'Ezra Jack Keats', 10,
'The Snowy Day tells the enchanting story of Peter as he experiences the magic of snowfall in his neighborhood for the very first time—a thrilling experience for any child! From making tracks in fresh snow to creating snow angels and saving a snowball in his pocket (only to find it melted later), Peter’s adventures capture all those simple joys associated with childhood curiosity during wintertime! Ezra Jack Keats’ groundbreaking illustrations feature an urban setting along with diverse characters which resonate deeply with readers from all backgrounds while highlighting themes such as exploration, playfulness,and friendship throughout this heartwarming tale that celebrates childhood wonderment! This book has become an essential read during winter months due to its relatable narrative that encourages kids everywhere to embrace nature around them.', 
'snowyday.jpg', 32, '9780140501827', '9.2 x 6.8 x 0.2 in', 'English', 'Viking Press', '1962-01-01', 7.99, 5.49, 12.99, 9.49),

('The Gruffalo', 'Julia Donaldson', 15,
'The Gruffalo is an imaginative rhyming tale about a clever mouse who outsmarts various predators by inventing stories about a terrifying creature called the Gruffalo—only to discover that this creature is real! As the mouse navigates encounters with foxes who want to eat him along with owls and snakes—and eventually meets up with none other than Gruffalo himself—the story unfolds into an exciting adventure filled with humor where wit triumphs over fearsome challenges faced along this journey! Julia Donaldson’s engaging storytelling combined with Axel Scheffler’s delightful illustrations creates an unforgettable reading experience perfect for young audiences looking for fun-filled narratives packed full of excitement while imparting valuable lessons on courage amidst adversity—making it one delightful read parents can enjoy sharing together too!', 
'gruffalo.jpg', 32,'9780142403877','9.4 x 6.2 x 0.3','English','Macmillan Children’s Books','1999-01-01',8.49,6.49,13.99,10.49),

('Oh, The Places You’ll Go!', 'Dr. Seuss', 22,
'Oh! The Places You’ll Go! is an inspiring book written by Dr.Seuss that encourages children (and adults!) alike to explore life’s many opportunities while facing challenges head-on with confidence & resilience throughout their journey! It begins by acknowledging how life can be unpredictable—filled with ups & downs—but reassures readers they have what it takes within themselves no matter where they end up going next—from exciting adventures abroad or simply navigating everyday obstacles at home; every page offers wisdom wrapped up within whimsical rhymes accompanied by vibrant illustrations showcasing colorful landscapes inviting exploration ahead! This beloved classic resonates deeply especially during milestone moments like graduations or new beginnings making it perfect gift choice celebrating growth & potential found within each individual—a true testament reminding us all we hold power over our destinies!', 
'placesyoullgo.jpg',56,'9780679805274','9.1x 6.1x 0.4','English','Random House Books for Young Readers','1990-02-03',11.99,8.49,17.99,14.49),

('The Cat in the Hat', 'Dr.Seuss',30,
'The Cat in the Hat is an iconic children’s book written by Dr.Seuss featuring an eccentric cat who turns what starts off as a dreary day into an exciting adventure filled with fun—and chaos! When two siblings find themselves bored at home on a rainy day while their mother is away; suddenly out pops this mischievous cat wearing his signature tall striped hat accompanied by Thing One & Thing Two causing all sorts of delightful mayhem throughout their house! As they engage together through playful antics; lessons about responsibility emerge amidst laughter reminding young readers how important it is not only enjoy life but also clean up after oneself when necessary too—making this classic tale both entertaining yet educational at once! Dr.Seuss’ whimsical rhymes combined alongside lively illustrations create unforgettable moments perfect for sparking imaginations across generations making it essential addition every child should have on their bookshelf!', 
'catinthehat.jpg',61,'9780394800011','9 x 6 x 0.3','English','Random House','1957-03-12',8.99,5.99,13.99,10.49);

-- Education Books

INSERT INTO books (title, author, stock, descriptions, image_url, page_count, isbn, dimension, languages, publisher, publication_date, soft_new_price, soft_used_price, hard_new_price, hard_used_price)
VALUES
('A Mind for Numbers', 'Barbara Oakley', 10, 
'A Mind for Numbers is a transformative book that helps students and professionals improve their ability to learn mathematics and science. Written by Barbara Oakley, an engineer and professor, the book provides practical strategies to tackle complex subjects, even for those who struggle with numbers. The book explores how the brain processes information, explaining concepts like focused and diffuse modes of thinking. It also discusses effective learning techniques such as chunking, retrieval practice, and overcoming procrastination. Whether you’re a student looking to ace exams or a professional needing to strengthen your analytical skills, this book provides invaluable insights to boost your learning potential.', 
'amindfornumbers.jpg', 336, '9780399165245', '8.3 x 5.5 x 0.9 in', 'English', 'TarcherPerigee', '2014-07-31', 14.99, 10.99, 22.99, 18.99),

('How to Read a Book', 'Mortimer J. Adler', 12, 
'How to Read a Book is a timeless guide on the art of reading effectively. First published in 1940, this book teaches readers how to actively engage with texts to extract deeper meaning. Mortimer J. Adler and Charles Van Doren break down reading into different levels—elementary, inspectional, analytical, and syntopical. The book provides techniques to critically analyze any piece of writing, whether fiction or non-fiction. Whether you are a student, educator, or lifelong learner, this book enhances comprehension and critical thinking, ensuring that reading is not just passive but an active and rewarding experience.', 
'howtoreadabook.jpg', 426, '9780671212094', '8.0 x 5.2 x 1.2 in', 'English', 'Touchstone', '1972-08-15', 13.99, 9.99, 21.99, 17.99),

('Make It Stick', 'Peter C. Brown', 15, 
'Make It Stick: The Science of Successful Learning explores cognitive psychology and how we can apply proven methods to improve learning. The book argues against common but ineffective study techniques such as rereading and cramming and introduces scientifically backed approaches like spaced repetition, interleaving, and self-testing. Written by cognitive scientists, the book presents real-world applications for students, teachers, and professionals looking to enhance retention and recall. It’s an essential read for anyone wanting to learn smarter, not harder, and make knowledge truly stick.', 
'makeitstick.jpg', 336, '9780674729018', '9.2 x 6.1 x 1.1 in', 'English', 'Harvard University Press', '2014-04-14', 16.99, 12.99, 24.99, 19.99),

('The Feynman Lectures on Physics', 'Richard P. Feynman', 8, 
'The Feynman Lectures on Physics is one of the most celebrated books on science education. Written by Nobel Prize-winning physicist Richard Feynman, it is based on his legendary lectures at Caltech. The book covers a wide range of topics, from basic mechanics to quantum physics, making it an essential resource for students and teachers. Feynman’s unique ability to break down complex concepts into simple explanations makes this book a must-read for anyone interested in understanding the principles of physics. It is engaging, insightful, and a brilliant example of how science should be taught.', 
'thefeynmanlectures.jpg', 1552, '9780465023820', '11.0 x 8.5 x 3.0 in', 'English', 'Basic Books', '2011-09-06', 39.99, 34.99, 59.99, 49.99),

('The Elements of Statistical Learning', 'Trevor Hastie', 6, 
'The Elements of Statistical Learning is a must-read for anyone diving into the world of machine learning and data science. Written by leading experts, the book covers essential statistical techniques, including regression, classification, neural networks, and clustering. It provides both theoretical foundations and practical applications, making it an invaluable resource for students, researchers, and professionals. The book is highly regarded in academia and industry alike, offering insights that are both deep and accessible. Whether you’re a beginner or an experienced data scientist, this book is an essential addition to your library.', 
'theelementsofstatlearning.jpg', 745, '9780387848570', '9.2 x 6.1 x 1.5 in', 'English', 'Springer', '2009-02-27', 49.99, 44.99, 69.99, 59.99),

('Pedagogy of the Oppressed', 'Paulo Freire', 9, 
'Pedagogy of the Oppressed is a revolutionary book that challenges traditional education systems and advocates for a more student-centered approach to learning. Paulo Freire argues that education should empower individuals rather than suppress critical thinking. He introduces the concept of problem-posing education, which encourages dialogue between teachers and students, fostering deeper understanding and social transformation. This book is widely studied in education and sociology and remains one of the most influential works on progressive education. It’s a must-read for educators, students, and activists committed to social change.', 
'pedagogyoftheoppressed.jpg', 192, '9780826412768', '8.0 x 5.0 x 0.6 in', 'English', 'Bloomsbury Academic', '2000-09-01', 14.99, 11.99, 22.99, 18.99),

('Why Don’t Students Like School?', 'Daniel T. Willingham', 11, 
'Why Don’t Students Like School? offers a deep dive into the cognitive psychology behind learning and education. Daniel T. Willingham, a cognitive scientist, explains how the brain processes information and what teachers can do to make learning more engaging. The book debunks myths about learning styles and emphasizes the importance of curiosity, problem-solving, and meaningful learning experiences. It’s an excellent resource for teachers, parents, and students who want to understand how learning works and how to make education more effective and enjoyable.', 
'whydontstudentslikeschool.jpg', 240, '9780470591963', '9.3 x 6.4 x 0.8 in', 'English', 'Jossey-Bass', '2009-03-06', 18.99, 14.99, 28.99, 24.99),

('The Art of Learning', 'Josh Waitzkin', 14, 
'The Art of Learning is an insightful book that delves into the psychology of mastery. Written by Josh Waitzkin, a chess prodigy and martial arts champion, the book outlines principles for learning and excelling in any discipline. It explores the mental strategies behind skill acquisition, resilience, and peak performance. Waitzkin’s personal experiences and deep reflections make this book an engaging read for students, athletes, and professionals looking to improve their learning process and achieve excellence.', 
'theartoflearning.jpg', 288, '9780743277464', '8.4 x 5.5 x 0.7 in', 'English', 'Simon & Schuster', '2008-05-08', 16.99, 12.99, 24.99, 19.99),

('Thinking, Fast and Slow', 'Daniel Kahneman', 10, 
'Thinking, Fast and Slow is a groundbreaking book that explores the two systems of human thought: System 1, which is fast, intuitive, and emotional, and System 2, which is slow, logical, and deliberative. Daniel Kahneman, a Nobel Prize-winning psychologist, explains how these systems shape our decision-making, often leading to biases and errors in judgment. The book provides insights into cognitive illusions, risk assessment, and behavioral economics, making it an essential read for students, educators, and professionals. By understanding how we think, we can improve our reasoning and decision-making in everyday life.', 
'thinkingfastandslow.jpg', 512, '9780374533557', '8.4 x 5.5 x 1.1 in', 'English', 'Farrar, Straus and Giroux', '2013-04-02', 16.99, 12.99, 24.99, 19.99),

('Grit: The Power of Passion and Perseverance', 'Angela Duckworth', 12, 
'Grit explores the key traits behind success, emphasizing that perseverance and passion are more crucial than talent. Angela Duckworth, a psychologist and former teacher, presents compelling research on how effort and resilience shape our achievements. The book includes inspiring stories of students, athletes, and professionals who succeeded through sheer determination. It provides practical strategies for developing grit in education, career, and personal growth. This book is a must-read for anyone looking to cultivate persistence and unlock their full potential.', 
'grit.jpg', 352, '9781501111112', '9.1 x 6.4 x 1.2 in', 'English', 'Scribner', '2016-05-03', 17.99, 13.99, 26.99, 21.99),

('Atomic Habits', 'James Clear', 15, 
'Atomic Habits is a revolutionary book on building good habits and breaking bad ones. James Clear presents a research-based approach to habit formation, focusing on small, incremental improvements. He introduces concepts like habit stacking, the two-minute rule, and identity-based habits to create lasting change. Whether you are a student, teacher, or professional, this book offers practical strategies to improve learning, productivity, and discipline. It is a must-read for anyone looking to transform their daily routines and achieve long-term success.', 
'atomichabits.jpg', 320, '9780735211292', '8.5 x 5.7 x 1.1 in', 'English', 'Avery', '2018-10-16', 18.99, 14.99, 27.99, 22.99),

('Deep Work', 'Cal Newport', 9, 
'Deep Work is a powerful book that teaches the importance of focused, undistracted work in an age of constant digital distractions. Cal Newport argues that deep work—intense concentration on cognitively demanding tasks—is the key to mastering complex skills and producing high-quality work. He provides actionable strategies to eliminate distractions, structure work time effectively, and enhance productivity. This book is essential for students, researchers, and professionals seeking to maximize learning and creativity.', 
'deepwork.jpg', 304, '9781455586691', '9.3 x 6.2 x 1.0 in', 'English', 'Grand Central Publishing', '2016-01-05', 17.99, 13.99, 26.99, 21.99),

('The Talent Code', 'Daniel Coyle', 8, 
'The Talent Code uncovers the secrets behind talent development by examining how the brain creates and strengthens skills. Daniel Coyle explores cutting-edge research in neurology and presents real-world examples of high-achieving individuals in sports, music, and academics. He introduces the concept of deep practice, ignition, and master coaching to unlock one’s potential. This book is a valuable resource for educators, students, and anyone looking to understand the science of skill-building and mastery.', 
'thetalentcode.jpg', 288, '9780553806847', '8.4 x 5.5 x 0.8 in', 'English', 'Bantam', '2009-04-28', 15.99, 12.99, 23.99, 18.99),

('Outliers: The Story of Success', 'Malcolm Gladwell', 14, 
'Outliers challenges the traditional view of success, arguing that extraordinary achievement is often the result of external factors such as culture, upbringing, and opportunity. Malcolm Gladwell introduces the famous “10,000-hour rule,” which suggests that mastering a skill requires extensive practice. The book examines case studies of successful individuals, from athletes to entrepreneurs, revealing the hidden forces behind their success. This eye-opening book is essential for students, educators, and anyone interested in understanding what it takes to achieve greatness.', 
'outliers.jpg', 336, '9780316017930', '8.2 x 5.5 x 0.9 in', 'English', 'Little, Brown and Company', '2008-11-18', 17.99, 13.99, 26.99, 21.99),

('The Power of Now', 'Eckhart Tolle', 11, 
'The Power of Now is a profound book on mindfulness and the importance of living in the present. Eckhart Tolle explains how focusing on the present moment can improve learning, creativity, and well-being. The book discusses concepts such as breaking free from overthinking, overcoming procrastination, and developing mental clarity. It is a valuable guide for students and professionals seeking to enhance focus, reduce stress, and improve their overall learning experience.', 
'thepowerofnow.jpg', 236, '9781577314806', '8.1 x 5.2 x 0.7 in', 'English', 'New World Library', '2004-08-19', 14.99, 10.99, 22.99, 18.99);

-- Health Books

INSERT INTO books (title, author, stock, descriptions, image_url, page_count, isbn, dimension, languages, publisher, publication_date, soft_new_price, soft_used_price, hard_new_price, hard_used_price)
VALUES
('The Obesity Code', 'Dr. Jason Fung', 10, 
'The Obesity Code by Dr. Jason Fung challenges conventional weight loss wisdom by focusing on the role of insulin and intermittent fasting. Dr. Fung explains how obesity is driven by hormonal imbalances rather than simply calorie intake. He presents compelling research on how modern eating habits disrupt metabolism and lead to long-term weight gain. The book provides a science-backed approach to weight management, explaining how intermittent fasting and proper meal timing can reset insulin levels and promote sustainable weight loss. This book is essential for anyone looking to achieve long-term health without restrictive dieting.', 
'theobesitycode.jpg', 328, '9781771641258', '8.5 x 5.5 x 0.9 in', 'English', 'Greystone Books', '2016-03-31', 16.99, 12.99, 24.99, 19.99),

('How Not to Die', 'Dr. Michael Greger', 12, 
'How Not to Die by Dr. Michael Greger reveals groundbreaking nutritional research on preventing and reversing chronic diseases. Covering conditions such as heart disease, diabetes, and cancer, the book provides evidence-based dietary recommendations to improve longevity and well-being. Dr. Greger emphasizes the power of plant-based nutrition and lifestyle changes in disease prevention. Each chapter is backed by scientific studies and practical tips on incorporating healthier food choices. This book is a must-read for those looking to enhance their health and prevent illness through diet.', 
'hownottodie.jpg', 432, '9781250066114', '9.2 x 6.2 x 1.5 in', 'English', 'Flatiron Books', '2015-12-08', 19.99, 14.99, 27.99, 22.99),

('The Blue Zones', 'Dan Buettner', 15, 
'The Blue Zones explores the secrets of the world’s longest-living populations. Dan Buettner travels to regions where people live exceptionally long and healthy lives, such as Okinawa, Sardinia, and Nicoya. He uncovers common lifestyle factors, including plant-based diets, natural movement, strong community bonds, and stress management. The book provides practical advice on how to adopt these longevity-enhancing habits. It is an inspiring and informative read for anyone interested in living a longer and healthier life.', 
'thebluezones.jpg', 320, '9781426207556', '8.3 x 5.5 x 0.8 in', 'English', 'National Geographic', '2010-10-19', 18.99, 13.99, 26.99, 21.99),

('The Sleep Revolution', 'Arianna Huffington', 9, 
'The Sleep Revolution by Arianna Huffington highlights the importance of sleep for health and productivity. Drawing from scientific research, she explains how sleep deprivation affects mental and physical well-being. The book discusses the benefits of quality sleep, offering practical tips on improving sleep hygiene, reducing stress, and creating a restful nighttime routine. It is an essential read for anyone looking to enhance their cognitive performance, mood, and overall health.', 
'thesleeprevolution.jpg', 368, '9781101904022', '9.1 x 6.4 x 1.2 in', 'English', 'Harmony', '2016-04-05', 17.99, 13.99, 26.99, 21.99),

('Why We Sleep', 'Matthew Walker', 8, 
'Why We Sleep by Matthew Walker is a fascinating exploration of sleep science. Dr. Walker explains the profound impact of sleep on brain function, memory, immunity, and emotional regulation. The book delves into how sleep deprivation contributes to chronic diseases and cognitive decline. He also offers evidence-based strategies to improve sleep quality and duration. This book is an eye-opening read for students, professionals, and anyone looking to optimize their health through better sleep.', 
'whywesleep.jpg', 368, '9781501144318', '8.6 x 5.7 x 1.0 in', 'English', 'Scribner', '2017-10-03', 18.99, 14.99, 27.99, 22.99),

('Breath: The New Science of a Lost Art', 'James Nestor', 14, 
'Breath by James Nestor uncovers the overlooked science of breathing. Through extensive research and firsthand experiences, Nestor explores how proper breathing techniques can improve physical and mental health. He discusses ancient breathing practices, modern medical studies, and how small changes in breathing habits can lead to significant health benefits. The book is packed with practical advice on how to breathe better for longevity, performance, and relaxation. This is a must-read for those interested in holistic health and wellness.', 
'breath.jpg', 304, '9780735213616', '8.4 x 5.4 x 0.9 in', 'English', 'Riverhead Books', '2020-05-26', 16.99, 12.99, 24.99, 19.99),

('The Mind-Gut Connection', 'Dr. Emeran Mayer', 11, 
'The Mind-Gut Connection by Dr. Emeran Mayer explores the fascinating link between gut health and mental well-being. He explains how the gut microbiome influences mood, cognition, and overall health. The book discusses how diet, stress, and lifestyle choices affect the brain-gut connection. Backed by scientific research, it provides practical guidance on improving digestive and mental health through proper nutrition and mindfulness. This book is an essential read for those looking to optimize both gut and brain health.', 
'themindgutconnection.jpg', 320, '9780062376558', '8.5 x 5.6 x 0.9 in', 'English', 'Harper Wave', '2016-07-05', 17.99, 13.99, 26.99, 21.99),

('Lifespan: Why We Age—and Why We Don’t Have To', 'Dr. David Sinclair', 10, 
'Lifespan by Dr. David Sinclair challenges the idea that aging is inevitable. The book presents groundbreaking research on the science of longevity, discussing how lifestyle choices, nutrition, and emerging medical advancements can extend lifespan and healthspan. Sinclair explores the role of genetics, cellular aging, and how we can slow down the aging process through diet and lifestyle. This book is a must-read for anyone interested in cutting-edge health science and longevity research.', 
'lifespan.jpg', 416, '9781501191978', '9.3 x 6.2 x 1.3 in', 'English', 'Atria Books', '2019-09-10', 19.99, 14.99, 27.99, 22.99),

('The Body: A Guide for Occupants', 'Bill Bryson', 12, 
'The Body by Bill Bryson is an entertaining and informative exploration of the human body. With his signature wit and curiosity, Bryson takes readers on a journey through our anatomy, uncovering fascinating facts and the latest scientific discoveries. From the complexity of our brains to the resilience of our immune system, the book explains how the body functions in a way that is both engaging and easy to understand. Packed with surprising insights and humor, this book is perfect for anyone interested in human biology and health.', 
'thebody.jpg', 464, '9780385539302', '9.1 x 6.3 x 1.4 in', 'English', 'Doubleday', '2019-10-15', 18.99, 14.99, 27.99, 22.99),

('The Immortal Life of Henrietta Lacks', 'Rebecca Skloot', 10, 
'The Immortal Life of Henrietta Lacks tells the incredible true story of the woman whose cells revolutionized medical research. Henrietta Lacks, a poor African American woman, unknowingly contributed to the most significant scientific breakthroughs, as her cells (HeLa cells) were taken without her consent and used to develop vaccines, cancer treatments, and more. Rebecca Skloot explores the ethical dilemmas of medical research while telling the deeply personal story of Henrietta and her family. This book is a must-read for those interested in bioethics, science, and medical history.', 
'theimmortallife.jpg', 381, '9781400052189', '8.3 x 5.4 x 1.1 in', 'English', 'Crown Publishing', '2010-02-02', 16.99, 12.99, 24.99, 19.99),

('Super Gut', 'Dr. William Davis', 9, 
'Super Gut by Dr. William Davis explores how gut health influences overall well-being. He explains how the microbiome affects digestion, metabolism, and mental health. By offering strategies to rebalance gut bacteria, Dr. Davis presents a revolutionary plan to improve energy, weight, and mood. The book includes practical tips, recipes, and a step-by-step guide to restore gut health naturally. This book is essential for those looking to improve their digestive system and overall wellness.', 
'supergut.jpg', 400, '9780593296938', '9.2 x 6.1 x 1.3 in', 'English', 'Avery', '2022-02-01', 19.99, 14.99, 27.99, 22.99),

('The Longevity Paradox', 'Dr. Steven Gundry', 14, 
'The Longevity Paradox by Dr. Steven Gundry reveals how we can live longer while maintaining great health. He debunks myths about aging and introduces dietary and lifestyle changes that promote longevity. Gundry explores the role of gut bacteria, inflammation, and diet in extending life expectancy. He provides a practical guide for improving cellular health and preventing age-related diseases. This book is an essential read for those who want to live not just longer but healthier.', 
'thelongevityparadox.jpg', 384, '9780062843395', '9.1 x 6.2 x 1.3 in', 'English', 'Harper Wave', '2019-03-19', 18.99, 13.99, 26.99, 21.99),

('The Circadian Code', 'Dr. Satchin Panda', 13, 
'The Circadian Code by Dr. Satchin Panda explains how our internal body clock affects sleep, metabolism, and overall health. He discusses how modern lifestyles disrupt natural rhythms, leading to obesity, diabetes, and fatigue. The book provides a plan to reset the body’s internal clock through proper sleep, meal timing, and light exposure. It’s an eye-opening read for those looking to optimize health using circadian rhythms.', 
'thecircadiancode.jpg', 288, '9780593135909', '8.5 x 5.5 x 0.8 in', 'English', 'Penguin Random House', '2018-06-26', 17.99, 13.99, 25.99, 20.99),

('Metabolical', 'Dr. Robert Lustig', 11, 
'Metabolical by Dr. Robert Lustig uncovers the hidden truths about food, nutrition, and metabolic health. He explains how processed foods impact metabolism and contribute to chronic diseases. Lustig provides practical advice on choosing healthier foods, understanding sugar’s impact on the body, and reversing metabolic disorders. This book is an essential read for those looking to take control of their health through better nutrition.', 
'metabolical.jpg', 416, '9780063027718', '9.3 x 6.3 x 1.2 in', 'English', 'Harper Wave', '2021-05-04', 19.99, 14.99, 27.99, 22.99),

('The Mindful Body', 'Ellen Langer', 8, 
'The Mindful Body by Ellen Langer explores the connection between the mind and physical health. Langer, a psychologist, argues that our thoughts can influence aging, disease, and healing. Through studies and real-life examples, she demonstrates how mindfulness and perception shape our health outcomes. The book challenges traditional medical beliefs and offers a new perspective on wellness. This book is a must-read for those interested in psychology, health, and mind-body medicine.', 
'themindfulbody.jpg', 320, '9781982194517', '8.4 x 5.5 x 1.0 in', 'English', 'Simon & Schuster', '2023-06-06', 18.99, 13.99, 26.99, 21.99);

-- History

INSERT INTO books (title, author, stock, descriptions, image_url, page_count, isbn, dimension, languages, publisher, publication_date, soft_new_price, soft_used_price, hard_new_price, hard_used_price)
VALUES 
('The Rise and Fall of Empires', 'John H. Richards', 10, 'A deep dive into the grand empires that shaped history, from the Roman Empire to the British Empire. This book provides an in-depth analysis of the political, economic, and cultural factors that led to their rise and ultimate collapse. The author uses primary sources and expert analysis to reconstruct historical events with great accuracy. Readers will find compelling narratives of conquest, diplomacy, and revolutions that reshaped the world. This book is ideal for history enthusiasts looking for a comprehensive overview of global empires.', 'rise.jpg', 560, '9781234567891', '9 x 6 x 1.5 in', 'English', 'Historical Press', '2005-04-12', 24.99, 15.99, 34.99, 20.99),
('War and Its Consequences', 'Michael Thompson', 8, 'War has been an integral part of human history. This book examines major conflicts from ancient battles to modern warfare. It delves into the reasons behind wars, their effects on societies, and the changes they brought to civilizations. Each chapter analyzes different aspects of war, including strategy, military innovation, and the lasting scars left on nations. Readers will gain a broader perspective on how wars shape the world and why they continue to be relevant today.', 'war.jpg', 450, '9789876543210', '8 x 5 x 1.2 in', 'English', 'War History Publishing', '2010-09-21', 19.99, 13.50, 29.99, 17.99),
('Ancient Civilizations Unveiled', 'Sarah R. Carter', 12, 'From Mesopotamia to the Mayan Empire, this book uncovers the secrets of ancient civilizations. With rich illustrations and well-researched content, it brings the past to life. Each civilization’s contributions to art, architecture, governance, and science are explored in detail. Readers will learn about the technologies, philosophies, and cultures that shaped human progress. The book is perfect for students and enthusiasts interested in understanding how ancient societies evolved.', 'civilizations.jpg', 480, '9783216549876', '10 x 7 x 1.8 in', 'English', 'Antique Books', '2012-06-14', 27.99, 18.99, 37.99, 23.99),
('The Story of World War II', 'James L. Peterson', 9, 'A gripping retelling of the events of World War II, from the invasion of Poland to the surrender of Japan. This book details the key battles, strategies, and political maneuvers that determined the course of the war. The author provides firsthand accounts from soldiers, leaders, and civilians, making history come alive. Each chapter is filled with dramatic moments that showcase the heroism and tragedy of one of the most significant wars in human history.', 'wwii.jpg', 620, '9786543217894', '9.5 x 6.5 x 2 in', 'English', 'War Chronicles Publishing', '2015-11-03', 32.99, 21.50, 44.99, 28.99),
('The Age of Revolution', 'Edward Harrison', 7, 'Between the 17th and 19th centuries, revolutions swept across the world. This book explores the American, French, and Industrial Revolutions, analyzing their causes and consequences. The impact of these revolutions on modern society is discussed in depth. The author also highlights lesser-known uprisings that played crucial roles in reshaping nations. Each chapter is packed with insights that help readers understand the evolution of political thought and democracy.', 'revolution.jpg', 500, '9784567891234', '9 x 6 x 1.7 in', 'English', 'Liberty Press', '2018-08-15', 23.99, 16.50, 31.99, 19.99),
('The Cold War: A Global Conflict', 'Rachel Simmons', 11, 'A detailed examination of the Cold War, the ideological battle between the United States and the Soviet Union. The book explains key events, from the Cuban Missile Crisis to the fall of the Berlin Wall. It includes perspectives from both sides of the conflict and explores how espionage, propaganda, and nuclear threats shaped international relations. A must-read for those interested in understanding the political tensions that defined the 20th century.', 'coldwar.jpg', 530, '9783698521470', '8.5 x 5.5 x 1.6 in', 'English', 'Cold War Studies', '2016-02-28', 25.99, 17.99, 35.99, 22.99),
('Medieval Kings and Their Kingdoms', 'Oliver Brown', 5, 'Step into the world of medieval rulers, where power was contested through battles, diplomacy, and betrayals. This book covers famous monarchs such as Charlemagne, Richard the Lionheart, and William the Conqueror. It details how these leaders expanded their empires, managed their courts, and influenced Europe’s history. The book includes fascinating tales of chivalry, feudalism, and the conflicts that shaped medieval society.', 'medieval.jpg', 470, '9789638527410', '10 x 6.5 x 1.9 in', 'English', 'Royal History Press', '2014-07-09', 28.50, 19.99, 38.99, 24.99),
('The Fall of Ancient Rome', 'Jonathan P. Moore', 6, 'Why did one of history’s greatest civilizations collapse? This book investigates the internal and external factors that led to the decline of Rome. From political corruption to barbarian invasions, the author presents a thorough analysis of the empire’s final years. Readers will gain insights into how a once-mighty empire crumbled and the lessons that can be learned from its downfall.', 'rome.jpg', 510, '978147258369a', '9.5 x 6.5 x 1.8 in', 'English', 'Empire Books', '2011-05-22', 26.99, 18.50, 36.99, 21.99),
('The Golden Age of Exploration', 'Robert J. Harrison', 10, 'This book delves into the Age of Exploration, highlighting the journeys of Columbus, Magellan, and Vasco da Gama. Readers will learn about the motivations behind these explorations, the challenges faced by sailors, and the impact of European expansion on indigenous cultures. Using detailed maps and historical documents, the author reconstructs the adventures of some of history’s greatest explorers.', 'exploration.jpg', 520, '9788527413698', '10 x 6.5 x 1.8 in', 'English', 'Voyager Press', '2013-10-11', 27.99, 18.50, 37.99, 22.99),
('The Industrial Revolution: Transforming the World', 'Emma D. Scott', 8, 'From steam engines to mechanized factories, this book provides a deep dive into the Industrial Revolution and its lasting impact on modern society. The author explores key inventions, economic shifts, and the challenges faced by workers. The book also discusses how industrialization reshaped cities, led to mass production, and changed labor dynamics across Europe and America.', 'industrial.jpg', 480, '9782583691470', '9.5 x 6 x 1.7 in', 'English', 'Modern History Books', '2017-05-30', 24.99, 16.99, 33.99, 20.99),
('The Great Depression: A Global Catastrophe', 'William C. Davis', 12, 'A detailed examination of the Great Depression and its far-reaching effects on economies and societies worldwide. The book traces the stock market crash of 1929, the subsequent collapse of banks, and how governments responded to the crisis. It also examines how the Depression led to political shifts and set the stage for World War II.', 'depression.jpg', 460, '9787413698521', '9 x 6 x 1.6 in', 'English', 'Economic Histories', '2014-03-15', 22.99, 14.99, 30.99, 18.99),
('The American Civil War: A Nation Divided', 'Henry T. Wilson', 9, 'The American Civil War remains one of the most defining moments in U.S. history. This book covers the causes, major battles, and the ultimate consequences of the war. With firsthand accounts and battlefield strategies, readers gain a comprehensive understanding of the conflict that shaped modern America.', 'civilwar.jpg', 540, '9783698521473', '10 x 6.5 x 1.9 in', 'English', 'Battlefield Press', '2016-11-07', 28.50, 19.99, 38.99, 24.99),
('The Renaissance: A Cultural Awakening', 'Laura P. Bennett', 7, 'The Renaissance was a period of artistic and intellectual rebirth. This book explores the works of Leonardo da Vinci, Michelangelo, and Galileo, examining their contributions to art, science, and literature. Readers will also learn about the political and philosophical changes that shaped the modern world.', 'renaissance.jpg', 500, '9781472583690', '9.5 x 6.5 x 1.7 in', 'English', 'Cultural Histories', '2015-08-22', 23.99, 16.50, 31.99, 19.99),
('The Ottoman Empire: Rise and Fall', 'Alexander G. Monroe', 6, 'Covering over 600 years of history, this book details the expansion and eventual decline of the Ottoman Empire. The author explores the empire’s military successes, administrative systems, and the reasons behind its downfall. Readers will gain insights into one of the longest-lasting empires in history.', 'ottoman.jpg', 530, '9783698521478', '9 x 6 x 1.8 in', 'English', 'Empire Books', '2012-02-14', 26.99, 18.50, 36.99, 21.99),
('The History of Human Rights', 'Samantha J. Clark', 11, 'This book traces the evolution of human rights, from the Magna Carta to modern international treaties. It examines how different societies have fought for freedom, equality, and justice throughout history. Readers will find case studies on major movements and landmark events that have shaped today’s human rights landscape.', 'humanrights.jpg', 490, '9787413698525', '9.5 x 6 x 1.7 in', 'English', 'Justice Press', '2018-06-10', 25.99, 17.50, 34.99, 20.99);


-- Horror Books

INSERT INTO books (title, author, stock, descriptions, image_url, page_count, isbn, dimension, languages, publisher, publication_date, soft_new_price, soft_used_price, hard_new_price, hard_used_price)
VALUES 
('The Haunting of Blackwood Manor', 'Samantha A. Carter', 12, 'The Haunting of Blackwood Manor tells the chilling tale of a young couple who move into a seemingly peaceful manor only to discover that the house holds dark secrets. Strange noises, unexplainable phenomena, and eerie visions haunt them, leading them to uncover a century-old curse. The book explores themes of isolation, fear, and the supernatural.', 'haunting.jpg', 320, '9781687413590', '9.5 x 6.5 x 1.8 in', 'English', 'Horror Press', '2019-03-15', 19.99, 13.99, 29.99, 17.99),
('Blood Moon Rising', 'Gary M. Mitchell', 15, 'Blood Moon Rising follows a group of friends who spend a night camping in the woods during a rare blood moon. As the night deepens, they realize they are not alone. Something ancient and malevolent stalks them, and their survival depends on uncovering the dark history of the forest. With intense horror and psychological suspense, this book will keep readers on the edge of their seats.', 'bloodmoon.jpg', 350, '9787413698523', '9 x 6.5 x 1.7 in', 'English', 'Mystery World', '2020-08-12', 22.99, 16.50, 33.99, 21.99),
('The Whispering Shadows', 'Lena O. Westbrook', 10, 'When a small town is plagued by a series of unexplained disappearances, local detective Emma Hayes finds herself investigating a series of eerie occurrences. As she delves deeper into the case, she discovers an ancient cult that worships the Whispering Shadows, entities that feed on fear. As the shadows close in, Emma must confront the town’s darkest secrets.', 'whispering.jpg', 400, '9783627413658', '9.5 x 6.5 x 1.9 in', 'English', 'Nightmare Press', '2017-06-10', 24.50, 17.99, 35.99, 23.99),
('The Cursed Doll', 'Margaret L. Fisher', 8, 'A seemingly innocent doll becomes the center of terror when it is gifted to a young girl. Strange accidents and terrifying dreams follow, leading the family to uncover the sinister history behind the doll. The book explores themes of possession, dark magic, and family trauma, making it a perfect blend of psychological horror and supernatural suspense.', 'doll.jpg', 280, '9785241357486', '8.5 x 5.5 x 1.5 in', 'English', 'Dark Tales Publishing', '2018-11-04', 19.99, 13.99, 29.99, 18.50),
('The Night Stalker', 'James R. Bell', 18, 'In The Night Stalker, a series of brutal murders rocks a quiet neighborhood, and detective Jack Cooper is assigned to the case. As the investigation progresses, he discovers the killer may not be human. With a relentless pace and terrifying twists, this book is a perfect choice for fans of supernatural thrillers and spine-chilling horror.', 'stalker.jpg', 350, '9787616352498', '9 x 6 x 1.8 in', 'English', 'Thriller Press', '2021-09-25', 21.99, 15.99, 32.99, 20.50),
('The Silent Ones', 'Kendall M. Harper', 13, 'The Silent Ones is a psychological horror novel that follows a group of strangers trapped in a remote mansion during a snowstorm. As the group grows increasingly paranoid, they realize one of them is not who they claim to be. The book delves into themes of isolation, trust, and the fear of the unknown.', 'silentones.jpg', 310, '9789256314783', '9 x 6.5 x 1.7 in', 'English', 'Cold Shadows Press', '2020-12-02', 20.99, 14.50, 31.99, 19.50),
('The Eyes of the Forgotten', 'Tess A. Reed', 14, 'A woman returns to her childhood home only to uncover long-buried secrets. The house holds a sinister presence, and strange occurrences force her to question her sanity. This book blends psychological horror with supernatural elements, creating a gripping and terrifying tale that will leave readers questioning what’s real and what’s not.', 'eyesforgotten.jpg', 330, '9788271469352', '9.5 x 6.5 x 1.8 in', 'English', 'Shadowscape Books', '2019-05-14', 22.50, 16.99, 33.99, 21.00),
('The Darkness Within', 'Phillip C. Summers', 11, 'When a family moves into a new house in the countryside, they discover the property’s tragic past. As strange happenings escalate, they learn that the house is haunted by a dark force that feeds on their fear. With a sinister atmosphere and relentless suspense, The Darkness Within is a terrifying journey into the heart of evil.', 'darknesswithin.jpg', 375, '9784862541735', '9 x 6.5 x 1.9 in', 'English', 'Haunting Press', '2017-10-21', 23.99, 17.50, 34.99, 22.99),
('The Blood-Slicked Path', 'Arthur L. Parker', 9, 'The Blood-Slicked Path follows the story of a detective investigating a string of grisly murders. As he digs deeper into the case, he uncovers a dark conspiracy that stretches back centuries. The book is filled with spine-chilling scenes and relentless twists that will keep readers on edge until the very last page.', 'bloodslicked.jpg', 350, '9787526814712', '9 x 6 x 1.7 in', 'English', 'Night Terror Press', '2020-03-17', 25.99, 19.99, 36.99, 24.50),
('The Shadow Beneath', 'Caleb R. Finch', 7, 'The Shadow Beneath tells the story of an archaeologist who uncovers an ancient tomb, only to unleash a malevolent entity. As the entity’s power grows, the archaeologist must find a way to stop the curse before it destroys everything he holds dear. This book blends ancient lore with modern horror, creating an unforgettable story of terror and suspense.', 'shadowbeneath.jpg', 340, '9781573469293', '9.5 x 6.5 x 1.8 in', 'English', 'Grim Tales Publishing', '2021-04-30', 21.99, 16.50, 32.99, 20.99),
('The Ritual', 'Kaitlyn R. Adams', 10, 'A group of college students unwittingly participate in an ancient ritual that opens a gateway to another world. As they begin to experience strange visions and disturbing hallucinations, they realize that they are not alone. The book combines supernatural horror with psychological suspense, making it a chilling and unpredictable read.', 'ritual.jpg', 290, '9786527413684', '8.5 x 5.5 x 1.5 in', 'English', 'Phantom Press', '2018-07-11', 19.50, 14.99, 28.99, 18.00),
('The Lurking Fear', 'Daniel C. Greene', 16, 'The Lurking Fear takes place in a small town where a series of brutal killings leave the community paralyzed with fear. As the investigation unfolds, the authorities realize the killer may be something far more terrifying than human. The book delves into themes of primal fear, supernatural horror, and the fragility of the human mind.', 'lurkingfear.jpg', 360, '9786257413599', '9 x 6.5 x 1.8 in', 'English', 'Dark World Press', '2021-01-20', 22.99, 16.50, 33.99, 21.99),
('The Demon’s Curse', 'Emily A. Scott', 14, 'The Demon’s Curse follows a young woman who is cursed after encountering a demon during a camping trip. As the curse begins to take hold, she must find a way to break it before it consumes her. The book blends demonic horror with psychological suspense, creating a tense and terrifying atmosphere.', 'demonscurse.jpg', 310, '9786527413690', '9 x 6 x 1.7 in', 'English', 'Infernal Press', '2018-10-15', 20.50, 15.99, 30.99, 20.99),
('The Specter’s Revenge', 'Nathaniel D. Thomas', 13, 'The Specter’s Revenge tells the story of a vengeful ghost who haunts a family after they move into an old Victorian house. The family must uncover the ghost’s tragic past in order to put its restless spirit to rest. With a mix of supernatural and psychological horror, this book is a truly terrifying read.', 'specterrevenge.jpg', 330, '9789647413526', '9 x 6 x 1.8 in', 'English', 'Ghostly Tales Press', '2020-09-12', 23.99, 17.50, 34.99, 22.50);


-- Mystery Books

INSERT INTO books (title, author, stock, descriptions, image_url, page_count, isbn, dimension, languages, publisher, publication_date, soft_new_price, soft_used_price, hard_new_price, hard_used_price)
VALUES 
('The Silent Witness', 'John R. Scott', 25, 'The Silent Witness follows Detective Samuel Ross as he investigates a series of seemingly unrelated deaths in a small town. Each victim has a connection to a secret past, and as Ross uncovers dark truths, he begins to suspect that the killer is someone he knows. This gripping mystery unfolds with unexpected twists, keeping the reader guessing until the very end.', 'silentwitness.jpg', 350, '9783769457128', '9 x 6 x 1.8 in', 'English', 'Mystery Press', '2020-02-15', 19.99, 13.99, 29.99, 18.50),
('The Vanishing Hour', 'Elena M. Woods', 30, 'The Vanishing Hour is a chilling mystery that centers on the disappearance of a well-known author, Elizabeth Harper. Detective Claire Jameson is called in to solve the case, but as she digs deeper, she discovers that Elizabeth’s disappearance is tied to a mysterious group from the past. As the investigation intensifies, Jameson realizes the line between the living and the dead might not be as clear as it seems.', 'vanishinghour.jpg', 370, '9786342859830', '9 x 6.5 x 1.7 in', 'English', 'Shadow Lake Books', '2019-09-18', 22.50, 16.00, 32.99, 21.00),
('The Final Clue', 'David A. Bennett', 20, 'The Final Clue is a psychological thriller that follows the unraveling of a complex murder case. Detective Michael Cross must connect a series of cryptic clues left by a brilliant but elusive killer. As he follows the twisted path of clues, Cross begins to question his own sanity and realizes that solving the case may come at a much higher personal cost.', 'finalclue.jpg', 340, '9787529821154', '9 x 6 x 1.8 in', 'English', 'Dark Secrets Press', '2021-06-21', 23.99, 17.00, 34.99, 22.50),
('Whispered Lies', 'Kara D. Flynn', 15, 'Whispered Lies is a suspense-filled mystery set in a small coastal village. When a body is found washed ashore, Detective Jane Taylor is called to investigate. As she delves into the lives of the townspeople, she uncovers secrets that some are willing to kill to keep hidden. This novel explores betrayal, deception, and the thin line between truth and lies.', 'whisperedlies.jpg', 330, '9786948235274', '8.5 x 5.5 x 1.6 in', 'English', 'Fictional Realm Publishing', '2020-11-30', 21.99, 15.50, 31.99, 20.00),
('The Case of the Missing Heirloom', 'Lori P. Carson', 18, 'The Case of the Missing Heirloom is a classic mystery novel where a wealthy family’s prized heirloom is stolen, and the entire family is thrown into turmoil. Private investigator Olivia Brown is hired to find the heirloom, but as she digs deeper, she uncovers a web of family secrets and hidden motives. This charming mystery is full of intriguing characters and unexpected turns.', 'missingheirloom.jpg', 310, '9783287125924', '9 x 6.5 x 1.6 in', 'English', 'Classic Mysteries Publishing', '2019-08-14', 22.99, 16.00, 33.99, 21.50),
('The Shadow in the Window', 'Caroline E. Moore', 22, 'The Shadow in the Window is a gripping psychological thriller where a woman, Grace, becomes obsessed with a mysterious figure she sees across the street in her neighbor’s window. As she begins to investigate, she unravels a series of secrets about her neighbor, and soon discovers that the shadow may not be as innocent as it seems. This suspenseful novel will keep you on the edge of your seat.', 'shadowwindow.jpg', 340, '9784182739825', '9 x 6 x 1.7 in', 'English', 'Suspenseful Pages Publishing', '2020-03-05', 23.50, 17.50, 34.50, 22.00),
('The Poisoned Chalice', 'Harold M. Fox', 19, 'The Poisoned Chalice takes place during a lavish banquet where a powerful businessman is poisoned after taking a sip from a ceremonial chalice. Detective Rachel Carter must investigate the crime amidst a web of corporate intrigue, family rivalry, and betrayal. As the case unfolds, Rachel discovers that the poisoned chalice may symbolize far more than just the murder weapon.', 'poisonedchalice.jpg', 320, '9789246375826', '9 x 6.5 x 1.8 in', 'English', 'Mystery Solvers Press', '2018-12-22', 21.00, 15.50, 30.99, 20.50),
('Murder in the Fog', 'Helen B. Williams', 28, 'Murder in the Fog follows Detective Mark Stevens as he investigates a murder that takes place in a remote, fog-covered town. The victim, a local historian, had been researching a long-forgotten crime from the town’s past. As Stevens digs deeper into the town’s history, he realizes that the fog may not be the only thing hiding dark secrets.', 'murderfog.jpg', 310, '9787459298641', '9 x 6 x 1.7 in', 'English', 'Foggy Mystery Press', '2021-01-17', 24.99, 18.00, 35.99, 23.00),
('The Secret Keeper', 'Samantha L. Ross', 25, 'The Secret Keeper is a fast-paced mystery where a woman, Emma, discovers a hidden journal left behind by her deceased mother. The journal holds a series of confessions and clues that lead Emma to uncover long-buried family secrets. As she investigates further, Emma realizes that some secrets are dangerous to uncover. This novel is filled with suspense and unexpected revelations.', 'secretkeeper.jpg', 300, '9789217405637', '9 x 6.5 x 1.6 in', 'English', 'Family Secrets Press', '2020-10-05', 22.99, 16.00, 32.99, 21.00),
('The Broken Promise', 'Jared K. Stone', 17, 'The Broken Promise tells the story of a detective who is called to investigate a cold case involving a missing girl. As he uncovers clues that lead to a broken promise made long ago, the detective begins to unravel a web of lies and deception that stretches far beyond the initial crime. This gripping mystery explores the consequences of broken trust and the lengths people will go to protect their secrets.', 'brokenpromise.jpg', 330, '9785431729855', '9 x 6 x 1.7 in', 'English', 'Dark Night Press', '2021-05-13', 23.99, 17.00, 34.99, 22.50),
('Behind Closed Doors', 'Olivia M. Davis', 22, 'Behind Closed Doors is a thrilling mystery where a young journalist, Amy, discovers that the perfect family she has been writing about is anything but. When she investigates a series of strange occurrences behind the family’s closed doors, she unravels a dark secret that has been hidden for years. This suspenseful novel explores the duality of appearances versus reality and the dangers of digging too deep into someone’s life.', 'closeddoors.jpg', 340, '9783129458335', '9 x 6 x 1.7 in', 'English', 'Tangled Tales Publishing', '2020-07-25', 24.99, 18.50, 36.99, 23.00),
('The Alibi', 'Rachel L. Green', 20, 'The Alibi is a gripping mystery novel that follows Detective Laura Carter as she investigates a series of murders where the prime suspect has a perfect alibi. As Carter digs deeper into the case, she realizes that the alibi may not be as flawless as it seems. This novel is a thrilling rollercoaster of twists and turns, keeping the reader hooked until the very last page.', 'alibi.jpg', 320, '9785372865468', '9 x 6 x 1.8 in', 'English', 'Whodunnit Press', '2019-08-02', 22.50, 16.99, 33.99, 21.50),
('The Last Witness', 'Victoria D. Wallace', 18, 'The Last Witness is a chilling mystery set in a small town where a young girl is the only witness to a series of violent crimes. As Detective Linda Turner investigates, she begins to question the girl’s reliability as a witness, and soon discovers that the truth may be more complex than anyone anticipated. This suspenseful novel explores themes of memory, perception, and the nature of truth.', 'lastwitness.jpg', 330, '9788269320574', '9 x 6 x 1.7 in', 'English', 'Truth Seekers Publishing', '2020-04-19', 21.99, 15.50, 32.99, 20.50),
('The Secret of the Old House', 'Monica S. Lee', 25, 'The Secret of the Old House follows a group of friends who uncover a dark mystery while exploring an old, abandoned house. As they investigate the history of the house, they discover that it is linked to an unsolved murder that occurred decades ago. As they piece together the clues, the friends realize that some mysteries are better left unsolved.', 'oldhouse.jpg', 350, '9783468290384', '9 x 6.5 x 1.8 in', 'English', 'Ancient Secrets Press', '2019-10-11', 22.99, 17.00, 33.50, 21.99),
('The Hidden Room', 'Nicholas K. Blake', 30, 'The Hidden Room is a captivating mystery where an old mansion holds secrets that could destroy the lives of its new owners. As the family settles in, they begin to notice strange occurrences that lead them to a hidden room in the house. Inside the room, they uncover evidence of a long-forgotten crime, and the family must face the terrifying truth that they may not be alone in the house.', 'hiddenroom.jpg', 340, '9782651745931', '9 x 6.5 x 1.8 in', 'English', 'Secret Passages Press', '2021-02-09', 23.00, 17.00, 34.00, 22.50);


-- Romance

INSERT INTO books (title, author, stock, descriptions, image_url, page_count, isbn, dimension, languages, publisher, publication_date, soft_new_price, soft_used_price, hard_new_price, hard_used_price)
VALUES 
('Love in the Time of Rain', 'Isabelle L. Parker', 20, 'Love in the Time of Rain is a story of two individuals who find love in the most unexpected circumstances. Set against the backdrop of a small coastal town, Emily and Thomas must navigate personal challenges and the turbulent weather of their pasts to discover the transformative power of love. This heartfelt romance explores the emotional highs and lows of falling in love and the resilience required to make it work.', 'loveinrain.jpg', 350, '9781687345592', '9 x 6 x 1.8 in', 'English', 'Summer Breeze Publishing', '2021-07-25', 19.99, 13.99, 29.99, 18.50),
('The Art of Heartbreak', 'Sophie D. Harris', 18, 'The Art of Heartbreak is a tale of a talented artist, Claire, who must cope with the dissolution of a relationship that once meant everything to her. As she seeks solace in her art, she begins a healing journey that leads her to new friendships, self-discovery, and eventually a second chance at love. This novel beautifully portrays love, loss, and the healing power of self-expression.', 'artofheartbreak.jpg', 320, '9787631245821', '9 x 6.5 x 1.7 in', 'English', 'Love Story Press', '2020-04-14', 22.99, 16.50, 33.99, 21.99),
('Forever and Always', 'Alexandra F. Winters', 25, 'Forever and Always follows the romantic journey of two people from different worlds who are brought together by fate. Sarah, a successful lawyer, and Ryan, a passionate musician, struggle to balance their personal aspirations with their deep connection. With captivating prose and poignant moments, this novel captures the essence of true love and the sacrifices that come with it.', 'foreverandalways.jpg', 380, '9783287416934', '9.5 x 6.5 x 1.8 in', 'English', 'Heartsong Publications', '2019-11-05', 24.99, 18.50, 35.99, 23.99),
('The Love Letter', 'Rebecca M. Stone', 17, 'The Love Letter tells the story of two lovers, Clara and Jack, who communicate through heartfelt letters after being separated by circumstances beyond their control. As the letters continue to reveal their innermost feelings, they discover that love transcends time and space. This novel is an ode to the timeless art of written words and the power they have to bring souls together.', 'loveletter.jpg', 340, '9789275637486', '8.5 x 5.5 x 1.6 in', 'English', 'Whispering Heart Publishing', '2018-08-14', 21.99, 16.00, 31.99, 20.50),
('A Dance in the Moonlight', 'Lucy K. Bennett', 22, 'A Dance in the Moonlight follows the love story of Eva and Michael, two people who are brought together by an unexpected encounter during a midnight dance under the stars. As their relationship deepens, they must confront their fears and past mistakes. The book explores themes of forgiveness, trust, and the belief that love can heal all wounds.', 'danceinmoonlight.jpg', 360, '9786524712586', '9 x 6.5 x 1.7 in', 'English', 'Starry Night Publications', '2021-06-10', 23.50, 17.00, 34.99, 22.00),
('The Heart’s Promise', 'Natalie S. Rogers', 20, 'The Heart’s Promise tells the story of Lily and Mark, two childhood friends who are reunited after years apart. As they rediscover each other, they are forced to confront the secrets and fears that kept them apart in the past. With emotional depth and beautifully written romance, this book explores themes of second chances and the enduring power of love.', 'heartspromise.jpg', 330, '9785482672397', '9 x 6.5 x 1.6 in', 'English', 'Whispers of Love Press', '2020-12-05', 21.50, 15.50, 31.99, 21.00),
('Falling for You', 'Chloe B. Williams', 15, 'Falling for You follows the story of Natalie, a woman who has built walls around her heart after a painful breakup. When she meets Evan, a charming but reserved man, she must decide whether she is ready to let go of her past and embrace a future with him. This sweet romance explores the challenges of moving forward in love while overcoming past heartbreak.', 'fallingforyou.jpg', 300, '9789376524892', '8.5 x 5.5 x 1.5 in', 'English', 'Heartfelt Publishing', '2019-02-20', 19.99, 14.50, 29.99, 18.50),
('Whispers of Love', 'Emma L. Peters', 30, 'Whispers of Love is a captivating romance that centers on Olivia and Daniel, two people from vastly different backgrounds who are brought together by a chance encounter. As they navigate their growing feelings for each other, they must also confront their own doubts and fears. This novel explores themes of fate, destiny, and the power of love to bring two people together against all odds.', 'whispersoflove.jpg', 310, '9787512369842', '9.5 x 6.5 x 1.7 in', 'English', 'Love Works Press', '2021-03-12', 25.99, 18.00, 36.99, 24.00),
('The Perfect Moment', 'Sophia R. Morgan', 18, 'The Perfect Moment tells the story of a woman, Elizabeth, who finds herself at a crossroads in life. When she meets Alex, a man who shares her passion for adventure, she embarks on a journey that will change her life forever. This heartfelt romance explores the idea of perfect timing and the serendipitous moments that lead to true love.', 'perfectmoment.jpg', 340, '9782387465630', '9 x 6 x 1.8 in', 'English', 'Sunset Publications', '2020-07-18', 22.00, 16.00, 32.99, 21.50),
('Seasons of the Heart', 'Victoria S. Johnson', 25, 'Seasons of the Heart follows the lives of two individuals who fall in love during the changing seasons of their lives. Set in a small town, this novel portrays the struggles, joys, and challenges of love as it weathers through the seasons. With tender moments and deep emotional insight, this book is a beautiful exploration of love’s enduring power.', 'seasonoftheart.jpg', 360, '9786423674181', '9.5 x 6.5 x 1.8 in', 'English', 'Rosewood Press', '2019-10-03', 24.50, 18.00, 35.99, 23.00),
('Love Beyond Time', 'Isabella P. Moore', 18, 'Love Beyond Time is a time-travel romance that follows Jane and William, who fall in love despite the impossibility of their situation. Jane, from the present day, is mysteriously transported back to the 19th century, where she meets William, a man whose fate is intertwined with hers. This book is a beautiful mix of historical romance and fantasy.', 'beyondtime.jpg', 350, '9788397129842', '9 x 6.5 x 1.7 in', 'English', 'Timeless Love Publishing', '2020-01-14', 23.99, 17.50, 34.99, 22.99),
('The Forever Dance', 'Leah T. Robinson', 23, 'The Forever Dance tells the story of a passionate love affair between two dancers who meet at a prestigious ballet academy. As they face challenges both personal and professional, they discover that love is a dance of its own—one that requires patience, trust, and commitment. With emotional depth and breathtaking imagery, this novel explores the dedication and sacrifice required for true love.', 'foreverdance.jpg', 340, '9781456732489', '9 x 6 x 1.8 in', 'English', 'Dancing Heart Publishing', '2021-08-15', 25.99, 18.00, 36.99, 24.99),
('A Love Like Ours', 'Emily B. Lang', 14, 'A Love Like Ours is a beautiful story about two people who meet during a difficult time in their lives. Chloe, a successful businesswoman, and Noah, a widowed artist, find solace in each other’s company as they navigate the grief and challenges of their pasts. This novel portrays the power of healing love and the belief that everyone deserves a second chance.', 'lovelikeours.jpg', 330, '9786420732904', '9 x 6 x 1.6 in', 'English', 'Soulful Romance Publishing', '2020-11-28', 22.50, 16.50, 32.99, 21.50),
('Tides of Love', 'Ariana L. Summers', 19, 'Tides of Love is a breathtaking romance set in a seaside town, following the love story of Anna and Ethan. When Anna moves to the town to escape her past, she meets Ethan, a local fisherman with a mysterious background. As their connection deepens, they both face emotional turmoil and secrets that threaten their love. This novel beautifully depicts the ebb and flow of love and the hope it brings even in the toughest of times.', 'tidesoflove.jpg', 310, '9786728394011', '9 x 6 x 1.7 in', 'English', 'Waves of Love Publications', '2020-06-02', 24.00, 17.50, 34.50, 22.00),
('A Kiss in the Dark', 'Anna W. Hatcher', 20, 'A Kiss in the Dark is a romantic suspense novel where love blossoms in the most unexpected of places. Sophia, a woman struggling with her past, meets the mysterious Luke, a man who carries his own emotional scars. As their relationship unfolds in the shadows of uncertainty, they discover that sometimes love is the brightest light in the darkest times.', 'kissinthedark.jpg', 325, '9786712584932', '9 x 6.5 x 1.6 in', 'English', 'Midnight Heart Press', '2019-09-08', 22.99, 17.00, 33.99, 21.50);



-- insert each book and  category 
INSERT INTO book_categories (book_id, category_id)
VALUES
(1, 1),(2, 1),(3, 1),(4, 1),(5, 1),(6, 1),(7, 1),(8, 1),(9, 1),(10, 1),(11, 1),(12, 1),(13, 1),(14, 1),(15, 1),
(16, 2),(17, 2),(18, 2),(19, 2),(20, 2),(21, 2),(22, 2),(23, 2),(24, 2),(25, 2),(26, 2),(27, 2),(28, 2),(29, 2),
(30,3),(31,3),(33,3),(32,3),(34,3),(35,3),(36,3),(37,3),(38,3),(39,3),(40,3),(41,3),(42,3),(43,3),(44,3),
(45,4),(46,4),(47,4),(48,4),(49,4),(50,4),(51,4),(52,4),(53,4),(54,4),(55,4),(56,4),(57,4),(58,4),(59,4),
(60,5),(61,5),(62,5),(63,5),(64,5),(65,5),(66,5),(67,5),(68,5),(69,5),(70,5),(71,5),(72,5),(73,5),(74,5),
(75,6),(76,6),(77,6),(78,6),(79,6),(80,6),(81,6),(82,6),(83,6),(84,6),(85,6),(86,6),(87,6),(88,6),
(89,7),(90,7),(91,7),(92,7),(93,7),(94,7),(95,7),(96,7),(97,7),(98,7),(99,7),(100,7),(101,7),(102,7),(103,7),
(104,8),(105,8),(106,8),(107,8),(108,8),(109,8),(110,8),(111,8),(112,8),(113,8),(114,8),(115,8),(116,8),(117,8),(118,8);




-- add discounts 
INSERT INTO discounts (discount_percentage,book_id,start_date,end_date)
values( 5, 1, "2025-02-01","2025-02-28"),
( 6, 34, "2025-02-01","2025-02-28"),
( 3, 66, "2025-02-01","2025-02-28"),
( 10, 100, "2025-02-01","2025-02-28"),
( 50, 18, "2025-02-01","2025-02-28");

-- add user
-- demo login: robin / demo1234
INSERT INTO users (username,name,email,password)
values('robin','robin','robin@gmail.com','$2b$10$GFegNMYtAv2/ho741gGyp.4eCj0c8FEmuCp/2FYg8qIX4fTbeg4Ka');

INSERT INTO discounts (discount_percentage,book_id,start_date,end_date)
VALUES(5,8,"2025-02-01","2025-02-28"),
(6,2,"2025-02-01","2025-02-28");

insert into staff(name,role,email,password,phone)
value("koadmin","admin","admin@gmail.com","$2b$10$ol6lh6VG9IQsL/PZSQ6Hj.u2wGwkMmFuVskCMJR1cNmG398KP9e3m","092222112");



use bookstoredb;
select * from users;

-- select * from books where bookOfTheWeek=1 ;

--     <input type="file" class="form-control image-upload d-none" id="imageInput" accept="image/*"
--                 name="image_url" disabled>
-- select * from discounts;
-- select * from books;
-- UPDATE books Set bookOfTheWeek =1 where book_id=3;
-- alter table books 
-- add column bookOftheWeek bool default false;

-- select * from book_categories where book_id=111;

-- Alter table users
-- Add column google_id varchar(255) default null;
