# Makefile Day 1 — Learning List

Topic: Makefile / Build tools · Day 1
Source: Recording 4 class recording only, first part. Examples below are as sir showed in class. The opening pre-class doubt about rebase squash / edit / abort (recording 3 topic) and the central-repository recap before the new topic are not included as new points. GitHub account and repository part of this same recording is in Recording 4 part B, separate file.

## 1. DevOps job — pull source code, compile, generate binary
- One-line: Developers push source code to central repository; DevOps engineer pulls it to a server, compiles it and generates the binary.
- Interview Q: What does a DevOps engineer do with the source code?
- Speak answer: All developers push code to central repository. As DevOps engineer I need all the source code. I pull it to one of the servers, compile the source code and generate the binary. That is our responsibility.
- Used for: Understanding where build work starts.
- Example (class): Sir started from central repository where all developers push code, then asked what we do next.
- Follow-up: Can we install source code directly on server? No, compile first.
- Must know: Yes · Asked: 0 · 📍 Recording 05:27

## 2. Source code cannot be installed directly — one installable file
- One-line: We download and install only one file, like one .exe file, but developers write code in many different files.
- Interview Q: Why can't we install source code directly?
- Speak answer: When you install WhatsApp or any software, you download only one file. That one file has all the features. But developers write in different files for a single project. It is our responsibility to take all the files, convert into binary and club them as a single file.
- Used for: Why compilation / build is needed.
- Example (class): WhatsApp install — one file downloaded, many features inside.
- Follow-up: Who clubs many files into one? DevOps engineer, using build tool.
- Must know: Yes · Asked: 0 · 📍 Recording 06:24

## 3. Compilation — human language to machine language 0 and 1
- One-line: System does not understand our instructions; compiler converts human-readable code into machine language, binary format.
- Interview Q: What is compilation?
- Speak answer: In big3.c we write instructions we can understand, but system will not understand. Machine understands only two things, zero and one — zero means off, one means on. It should be in binary format. Compiler converts what development team writes into machine-understandable language.
- Used for: Basic meaning of compile.
- Example (class): big3.c instructions converted so machine can run them.
- Follow-up: What is compiler's job? Convert human language to machine language.
- Must know: Yes · Asked: 0 · 📍 Recording 08:44

## 4. Different language, different compiler — GCC, G++, javac
- One-line: C uses GCC, C++ uses G++, Java uses javac; in college days C was compiled in Turbo C.
- Interview Q: Which compiler is used for C, C++ and Java?
- Speak answer: Different programming languages, different compilers. For C programming in industry we use GCC. We use G++ for C++ compilation. For Java we use javac. In college days we compiled C program in Turbo C; without Turbo C we could not run that program.
- Used for: Choosing correct compiler for project language.
- Example (class): Sir asked how we compiled in college — Turbo C, javac answers came.
- Follow-up: Full form of GCC? GNU C compiler, as sir said.
- Must know: Yes · Asked: 0 · 📍 Recording 10:27

## 5. Compilation steps — preprocessing, compilation, assembly, linking, loading
- One-line: Any program we compile undergoes these steps and finally we get the executable.
- Interview Q: What are the steps in compilation?
- Speak answer: Preprocessing, then compilation, assembly, linking and loading, and it executes, gets the executable. Any file you give, C program or Java, these are the steps it undergoes.
- Used for: Explaining what happens inside compile.
- Example (class): Sir listed the steps for a C program on the board.
- Follow-up: What is final output? Executable / binary file.
- Must know: Yes · Asked: 0 · 📍 Recording 12:19

## 6. Preprocessing — check resources, syntax and memory
- One-line: Preprocessing checks whether system has resources like CPU and memory to compile, checks syntax, and reserves memory for variables.
- Interview Q: What happens in preprocessing stage?
- Speak answer: It will check whether system has resources to compile the program you gave. It needs CPU, it needs memory, because in between it has to create temporary things. It will check syntax also. Suppose you define int a in program, it has to reserve some memory temporarily till execution, to store anything in a.
- Used for: First compilation step explanation.
- Example (class): Variable int a defined in program, memory reserved for it.
- Follow-up: Why memory needed before execution? To store variable values.
- Must know: Yes · Asked: 0 · 📍 Recording 12:51

## 7. .c to .o to .exe — object file, linking libraries
- One-line: Compilation converts big3.c to big3.o object file; linking joins libraries and generates big3.exe, the binary.
- Interview Q: How does .c file become .exe file?
- Speak answer: If you give big3.c, you will get big3.o, object file. Then it will link with libraries — maybe you have written scanf, printf and included stdio.h in beginning. After linking and loading it generates big3.exe. Exe is the binary, installable file. My target is to generate exe file.
- Used for: Understanding .o and .exe files.
- Example (class): big3.c → big3.o → big3.exe; stdio.h, scanf, printf mentioned by sir.
- Follow-up: Do we need to know library details? No, developers know; we understand how it works.
- Must know: Yes · Asked: 0 · 📍 Recording 14:04

## 8. Dependency — .o depends on .c, many .o link into one abc.exe
- One-line: big3.o depends on big3.c, fact.o depends on fact.c; linking both .o files generates one abc.exe with both features.
- Interview Q: What is dependency in build?
- Speak answer: big3.o depends on big3.c. If there are multiple files, fact.c will generate fact.o. Link both and generate exe file, abc.exe. abc.exe has two features — biggest of three and factorial. Add reverse.c, reverse.o, link it, single file has three features now.
- Used for: Why Makefile writes dependencies.
- Example (class): big3 + factorial = abc.exe two features; reverse added as third feature example.
- Follow-up: Can we give our own name to exe? Yes, product name we decide.
- Must know: Yes · Asked: 0 · 📍 Recording 15:12

## 9. Build tools — make for C, Maven for Java
- One-line: Where to include all these files and features is defined in build tools; C projects use make / Makefile, Java projects use Maven.
- Interview Q: What is a build tool? Name some.
- Speak answer: All these things, I need to include these many features, these many files — where do we include? That is build tools. For C projects we use make, Makefile. For Java projects we use Maven. Make is a build tool, Maven is a build tool. Sir also mentioned one more Java build tool name along with Maven.
- Used for: Choosing build tool by language.
- Example (class): C project input to make gives binary; Java source to Maven similarly.
- Follow-up: Input and output of build tool? Source code input, binary / executable output.
- Must know: Yes · Asked: 0 · 📍 Recording 16:57

## 10. make utility — running make looks for Makefile
- One-line: make is a utility; the moment we run make command, it looks for Makefile and runs it.
- Interview Q: What happens when you run make command?
- Speak answer: Make will write a Makefile — first we write Makefile, then moment I run make command, it looks for Makefile. Make is a utility. If you give C or C++ project as input, you will get binary or executable file, installable file.
- Used for: Starting the build.
- Example (class): Sir ran make in the project directory and Makefile executed.
- Follow-up: What if Makefile is not there? make has nothing to run.
- Must know: Yes · Asked: 0 · 📍 Recording 17:44

## 11. Makefile target and dependency — abc.exe depends on f1.o f2.o
- One-line: First define target abc.exe; colon indicates dependency — abc.exe depends on f1.o and f2.o.
- Interview Q: How do you write target and dependency in Makefile?
- Speak answer: First thing, define target abc.exe. Your company name, product name, you decide. If I want to generate abc.exe, on which files it is depending? Corresponding .o files, f1.o f2.o. Colon indicates dependency — abc depending on these two files.
- Used for: First line of every Makefile rule.
- Example (class): Two C files f1.c and f2.c taken by sir.
- Follow-up: What does colon mean? Dependency.
- Must know: Yes · Asked: 0 · 📍 Recording 18:57

## 12. Tab and linking command — gcc -o abc.exe f1.o f2.o
- One-line: Next line must start with at least one tab, then system command gcc -o abc.exe f1.o f2.o links .o files and generates abc.exe.
- Interview Q: What command links .o files into abc.exe?
- Speak answer: After dependency line, give a tab, at least one tab you should give. Then write gcc -o abc.exe f1.o f2.o. It will link both .o files and generate abc.exe. This is linking stage command.
- Used for: Final product generation line in Makefile.
- Example (class): Sir wrote the gcc -o line under abc.exe target.
- Follow-up: Is tab compulsory? Yes, tab is syntax, compulsory for system commands.
- Must know: Yes · Asked: 0 · 📍 Recording 19:39

## 13. .o file rules — gcc -c compiles each .c file
- One-line: We don't have .o files, so write rules: f1.o depends on f1.c with tab gcc -c f1.c; same for f2.o.
- Interview Q: How are .o files generated in Makefile?
- Speak answer: Do we have .o files? No. So write here also: f1.o depends on f1.c, next line tab gcc -c f1.c. Similarly f2.o depends on f2.c, tab gcc -c f2.c. gcc -c means compile. It compiles f1.c and generates f1.o target.
- Used for: Compiling each source file separately.
- Example (class): f1.c and f2.c rules written below abc.exe rule.
- Follow-up: Can we write multiple commands? Yes, sir said we can write multiple system commands.
- Must know: Yes · Asked: 0 · 📍 Recording 20:44

## 14. How make executes — dependency first, then target
- One-line: make looks for .o files; if not there, it jumps to .o rules, generates them, then comes back and executes linking command.
- Interview Q: In what order does make execute Makefile?
- Speak answer: Moment execution comes, it will look for .o files — abc depends on .o files, .o files are not there. Immediately it will jump, it will not execute this one. It searches if .o depends on anything, yes .c file. It executes gcc -c, generates .o files first. Once generated, it goes back, jumps here, then executes linking command and generates abc.exe.
- Used for: Understanding build order, no manual sequence needed.
- Example (class): Sir traced jump from abc.exe rule to f1.o, f2.o rules and back.
- Follow-up: Which is target, which is dependency? Left of colon target, right side dependencies.
- Must know: Yes · Asked: 0 · 📍 Recording 21:27

## 15. Adding one more feature file — add .o dependency and its rule
- One-line: To add f3.c feature, add f3.o in abc.exe dependencies and write f3.o rule; same way palindrome pal.c was added later.
- Interview Q: How do you add a new file / feature to Makefile build?
- Speak answer: Suppose I have f3.c also, one more file to include. Add f3.o here in abc.exe dependency, and write f3.o depends on f3.c rule also. Don't write f3.c directly in abc.exe line; write f3.o. Same sir did for palindrome: pal.o added, pal.o depends on pal.c, gcc -c pal.c, and included in main.c.
- Used for: Growing product feature by feature.
- Example (class): f3 example on board; later pal.c palindrome added to abc.exe, three features working.
- Follow-up: Result after adding pal? abc.exe asked palindrome input, 121 shown palindrome.
- Must know: Yes · Asked: 0 · 📍 Recording 23:00

## 16. Industry format — main.c calls functions, DevOps need not change code
- One-line: Real source comes in industry standard format: main.c has main, other .c files have only functions; DevOps engineer does not make these code changes.
- Interview Q: How does source code come from developers?
- Speak answer: Files copied from Google were not in industry standard format, sir converted them. main.c writes main and calls biggest-three and factorial functions. big3.c and fact.c have only functions, void function, no return. When you pull source code from GitHub repository it is already in industry standard format, you just compile it. As DevOps engineer you do not have to make these changes; sir did it because we don't have developers here.
- Used for: Knowing our boundary — build, not code writing.
- Example (class): main.c, big3.c, fact.c — three files, functions only in big3 and fact.
- Follow-up: Who writes source files? Development team; they store in Git repository.
- Must know: Yes · Asked: 0 · 📍 Recording 27:57

## 17. Makefile name and syntax — only target, colon, dependency, tab, command
- One-line: File name should be Makefile, M can be caps, no other name; syntax is target colon dependencies, next line tab system commands.
- Interview Q: What is Makefile syntax?
- Speak answer: Name of Makefile should be Makefile, or M can be caps. Should not be any other name. Syntax is very simple, only two lines: target, colon, dependency one, dependency two. Next line give a tab, then system commands. Tab is compulsory, not for dependency line, only for system commands.
- Used for: Writing any Makefile correctly.
- Example (class): abc.exe depends on main.o big3.o fact.o, tab gcc -o abc.exe with those .o files; then each .o rule.
- Follow-up: How many Makefiles? Sir said now one Makefile only, he is showing one Makefile.
- Must know: Yes · Asked: 0 · 📍 Recording 30:52

## 18. Install make and gcc, run make — warnings ok, .o and abc.exe generated
- One-line: If make command not found, install make and gcc; then run make, ignore warnings if no errors, .o files and abc.exe are generated.
- Interview Q: make command not found — what do you do? What happens on running make?
- Speak answer: Moment I run make, it looks for Makefile and runs it, but I got error make command not found. We need to install make, install gcc. After installing, run make — there were some warnings, ignore warnings, no errors. ls showed corresponding .o files and abc file also, along with big3.c, fact.c, main.c and Makefile.
- Used for: First build on a fresh server.
- Example (class): Sir installed make and gcc on Linux server, then make compiled all files.
- Follow-up: Full form of GCC? GNU C compiler.
- Must know: Yes · Asked: 0 · 📍 Recording 35:26

## 19. Run abc.exe — two features in one binary
- One-line: Running abc.exe asks numbers and gives biggest of three and factorial — two features in one abc.exe.
- Interview Q: How do you verify build is working?
- Speak answer: Run abc, enter three, four, five — five is biggest. Enter integer four — factorial is working. Again 80, 45, 3 — 78 is largest sir entered, factorial of five is 120. Two features in one abc.exe, both working.
- Used for: Testing the built product.
- Example (class): Inputs 3 4 5 → 5 biggest; 5 → factorial 120.
- Follow-up: What is inside abc.exe? Zeros and ones, machine language, we cannot understand but it works.
- Must know: Yes · Asked: 0 · 📍 Recording 37:18

## 20. Binary cannot be edited — change source, recompile
- One-line: We cannot edit abc.exe directly; make changes in .c source files and recompile every time product change is needed.
- Interview Q: Can we edit the binary / exe file directly?
- Speak answer: I want output in next line — can I edit abc.exe? No. Edit the C files, make changes in source code, recompile it. Every time you need changes in product, recompile. WhatsApp also — can you directly change WhatsApp settings feature? No. Software we install is all in binary; if not binary it will not work.
- Used for: Why source code is precious.
- Example (class): Next-line change needed in factorial output; later sir changed fact.c and pal.c, recompiled, new abc.exe correct.
- Follow-up: What does make say if nothing changed? Up to date — sir showed running make again.
- Must know: Yes · Asked: 0 · 📍 Recording 38:52

## 21. Delete binary and .o, rebuild from source — secure source in Git
- One-line: Delete abc and all *.o files, still fraction of second to build abc.exe again if source code is there; that is why source is secured in Git / GitHub repository.
- Interview Q: Why do we secure source code in Git repository?
- Speak answer: Delete rm -rf abc, delete *.o, all .o files. You have only source code — fraction of second to build abc.exe if I have source code. That is why we secure source code in GitHub or Git repository. If someone modifies source code, we will know who modified, who deleted. If I have source code I can build product anytime.
- Used for: Value of version control for build.
- Example (class): Sir removed abc and *.o, only .c files and Makefile remained.
- Follow-up: .o file can we understand? No, .o also binary already, object file.
- Must know: Yes · Asked: 0 · 📍 Recording 41:07

## 22. gcc -c is compilation stage, gcc -o is linking stage
- One-line: gcc -c lines compile .c to .o; gcc -o abc.exe line only links ready .o files, no compilation there.
- Interview Q: Which Makefile line is compilation and which is linking?
- Speak answer: In Makefile, preprocessing, compilation, assembly and linking steps happen. gcc -c big3.c — this is compilation stage. gcc -o abc.exe main.o big3.o fact.o pal.o — this is just linking. If binaries .o are there already, it will link them and generate abc.exe. In linking stage there is no compilation.
- Used for: Explaining Makefile lines in interview.
- Example (class): Sir pointed compilation lines and linking line in his Makefile.
- Follow-up: Can we understand .o like .c? No, .o converted into binary already.
- Must know: Yes · Asked: 0 · 📍 Recording 46:16

## 23. DevOps is like a cook — tools plus technique and process
- One-line: Developers give raw source code like ingredients; DevOps cook builds single binary item, and must learn tools, techniques, process and methods, not tools only.
- Interview Q: What is DevOps engineer's role in build?
- Speak answer: To cook vegetable biryani you need rice, vegetables, masala, salt, water — raw ingredients you cannot eat, you need to cook. Same, developers give raw source code, we as DevOps engineer take .c files, cook it, give single item abc.exe. Cook must know mixer, stove, cooker — tools. Only tools is not good cook; he must learn technique, process, method, way to cook and give good taste. Same ingredients and tools to two people, taste will not be same.
- Used for: Remembering build role and skill needed.
- Example (class): Vegetable biryani — hundreds of ingredients, one box single item; product also one.
- Follow-up: Who tastes first? Testing team, like tasting biryani.
- Must know: Yes · Asked: 0 · 📍 Recording 47:56

## 24. Build, binary, executable, artifact — release after testing
- One-line: Binary / executable / installable file before testing is build, also called artifact; once tested and ready for customer, it is release.
- Interview Q: What is build, artifact and release?
- Speak answer: Developers provide source code, we build product. Build means binary, executable, installable file, before we release to testing team. This binary we call build, executable, artifact — all same. Once build is tested, okay, ready to release to customer, we call it release. Release also is a build, tested build.
- Used for: Correct words in DevOps daily work.
- Example (class): abc.exe given to testing team; if testing certifies good, release to customer.
- Follow-up: If testing finds not as per requirement? Goes back, changes, build again, give testing again.
- Must know: Yes · Asked: 0 · 📍 Recording 53:28

## 25. Development, build, testing cycle circulates till release
- One-line: Development gives source, DevOps builds, testing tests; if not okay it circulates in these three teams again, if okay release to customer.
- Interview Q: How does code flow between development, DevOps and testing?
- Speak answer: Ingredients stored at one place, I take as cook, build single binary, give to testing team. Testing team will eat — this is according to customer requirement or not, they know. If more spicy needed, development team changes, I build again, give testing again. It circulates in these three teams only. If testing team certifies this is good, then we release to customer.
- Used for: Overall software delivery flow.
- Example (class): Biryani tasting — spicy or not as per customer, cook again and serve.
- Follow-up: Today's task sir gave? Write Makefile and run that Makefile.
- Must know: Yes · Asked: 0 · 📍 Recording 54:43
