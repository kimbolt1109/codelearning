// Automatically generated from learning_curriculum.md. Do not edit directly.
const CURRICULUM_DATA = {
  "title": "Project AETHER — Complete Self-Study Curriculum",
  "intro": "> **Goal:** By the end of this curriculum you can build a production-grade, decentralized  \n> C++20/23 messaging engine with a native UTXO cryptocurrency from scratch, alone,  \n> without referencing any external architecture document.\n\n**Estimated time:** 10–14 months at 3–4 hours/day  \n**Prerequisites:** You can write a C++ `main()`, compile it, and understand pointers.  \n**Benchmark:** Each phase ends with a mini-project. Do not move forward until you can  \nbuild that project cold — no copy-paste, no tutorial open.\n\n---",
  "phases": [
    {
      "id": -1,
      "title": "Phase 00: Absolute Beginner Foundations",
      "duration": "Weeks -4 to 0",
      "intro": "This phase is for absolute coding beginners. If you cannot write a basic loop or don't know what a variable is, start here. If you can already write basic programs, skip directly to Phase 0.",
      "concepts": [
        "**How Computers Run Code**: From source code text (`.cpp`) to machine code (binary compilation).",
        "**Variables & Data Types**: Storing integers (`int`), decimals (`float`, `double`), characters (`char`), and truth values (`bool`).",
        "**Control Flow Branches**: Making decisions using conditional blocks (`if`, `else if`, `else`).",
        "**Control Flow Loops**: Running tasks repeatedly using `while` and `for` loops.",
        "**Functions & Scope**: Structuring reusable blocks of logic, passing parameters, and understanding variable lifecycle.",
        "**Pointers & Memory Addresses**: Visualizing RAM as numbered slots. What the reference (`&`) and dereference (`*`) operators do.",
        "**Console I/O & Collections**: Reading user text (`std::cin`), printing outputs (`std::cout`), and storing lists of elements (`std::vector`)."
      ],
      "code_patterns": [
        {
          "number": 1,
          "name": "Hello World structure",
          "code": "#include <iostream>\n\nint main() {\n    std::cout << \"Aether Core Initialized!\" << std::endl;\n    return 0;\n}"
        },
        {
          "number": 2,
          "name": "Basic loop and conditional",
          "code": "#include <iostream>\n\nvoid PrintEvenNumbers(int max) {\n    for (int i = 1; i <= max; ++i) {\n        if (i % 2 == 0) {\n            std::cout << i << \" is even\" << std::endl;\n        }\n    }\n}"
        },
        {
          "number": 3,
          "name": "Pointers and addresses",
          "code": "#include <iostream>\n\nvoid ModifyValue(int* ptr) {\n    if (ptr) {\n        *ptr = 42; // Change value at address\n    }\n}\n\nint main() {\n    int val = 10;\n    std::cout << \"Before: \" << val << \" at address \" << &val << std::endl;\n    ModifyValue(&val);\n    std::cout << \"After: \" << val << std::endl;\n    return 0;\n}"
        },
        {
          "number": 4,
          "name": "Vectors and dynamic arrays",
          "code": "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> numbers;\n    numbers.push_back(5);\n    numbers.push_back(15);\n    \n    for (size_t i = 0; i < numbers.size(); ++i) {\n        std::cout << \"Element \" << i << \": \" << numbers[i] << std::endl;\n    }\n    return 0;\n}"
        }
      ],
      "swe_skills": [
        "**Compiler setup**: Install Visual Studio Code and compile C++ using `g++` or `clang++` in the terminal.",
        "**Reading error logs**: Learn to read compiler errors (like missing semicolons or undeclared identifiers). Do not fear the compiler console.",
        "**Basic Print Debugging**: Using `std::cout` statements to inspect variable values and track program execution step-by-step."
      ],
      "security_angle": [
        "**Zero-Check & Input Validation**: Never trust user input. Dividing a number by an integer from `std::cin` without verifying it is non-zero will trigger a crash (division by zero / denial of service).",
        "**Buffer boundaries in basic arrays**: C-style fixed arrays (`int arr[5]`) do not check bounds. Writing to `arr[5]` (6th element) causes memory corruption. Use `std::vector` or `std::array` instead."
      ],
      "videos": [
        {
          "title": "Search: **\"C++ Tutorial for Beginners Caleb Curry\"**",
          "videoId": "vLnPwxZdW4Y"
        },
        {
          "title": "Search: **\"C++ Programming for Beginners freeCodeCamp\"**",
          "videoId": "ZzaPdONgOPg"
        },
        {
          "title": "Search: **\"C++ Programming Course The Cherno\"** (watch episodes 1 to 10)",
          "videoId": "18c3MTX0PK0"
        }
      ],
      "project": "Build a text-based contact registry. The program runs in a loop in the terminal. It allows the user to: 1. Add a contact (first name, phone number) to a list stored in a `std::vector<Contact>`. 2. List all contacts. 3. Search for a contact by name and print their phone number. Ensure it handles invalid menu options gracefully. Run under your compiler.\n\n---",
      "prerequisites": "",
      "integration_sequence": [],
      "benchmark_targets": []
    },
    {
      "id": 0,
      "title": "Phase 0: Baseline Audit",
      "duration": "Week 1",
      "intro": "Before studying anything, build these three programs from scratch.  \nIf you cannot, start from Phase 0 prerequisites first.\n\n```\nProgram 1: A TCP echo server. Accepts a client, reads bytes, sends them back, closes.\nProgram 2: A SHA-256 hasher. Takes a file path, prints the hex digest.\nProgram 3: A binary file parser. Reads a custom binary format you define with a magic\n           header, a 4-byte length, and a payload. Rejects malformed input.\n```\n\nIf Program 1 takes more than 3 hours, study the prerequisite list below first.",
      "concepts": [],
      "code_patterns": [],
      "swe_skills": [],
      "security_angle": [],
      "videos": [],
      "project": "",
      "prerequisites": "**Books to read cover-to-cover:**\n- *The C Programming Language* — Kernighan & Ritchie (read it even though you want C++)\n- *A Tour of C++* — Bjarne Stroustrup (3rd edition, covers C++20)\n\n**Concepts to confirm you understand before Phase 1:**\n- Stack vs heap allocation, `new` vs `malloc`, what a destructor does\n- What a pointer is. What a dangling pointer is. What a double-free is.\n- The compile/link pipeline: `.cpp` → object file → binary\n- What `#include` actually does (copy-paste of text)\n- Endianness: big-endian vs little-endian on the wire\n\n---",
      "integration_sequence": [],
      "benchmark_targets": []
    },
    {
      "id": 1,
      "title": "Phase 1: Modern C++20/23 Mastery",
      "duration": "Weeks 2–7",
      "intro": "This is the single most important phase. Every bug in AETHER will trace back to  \nsomething you missed here. Do not rush.",
      "concepts": [
        "**RAII** (Resource Acquisition Is Initialization): every resource lives inside an\nobject whose destructor releases it. No naked `new`. No naked `close()`.",
        "**Ownership semantics**: `unique_ptr` = sole owner, `shared_ptr` = shared owner,\n`weak_ptr` = non-owning observer. Know when each is appropriate.",
        "**Move semantics**: `std::move` does not move — it casts to an rvalue reference.\nThe actual move happens in the move constructor/assignment.",
        "**`std::span`**: a non-owning view over contiguous memory. This is your zero-copy primitive.",
        "**Template metaprogramming basics**: `if constexpr`, `requires`, concepts.",
        "**`std::optional`, `std::variant`, `std::expected`** (C++23): replacing error codes cleanly.",
        "**Structured bindings**: `auto [a, b] = pair;`",
        "**Ranges and views** (C++20): lazy evaluation over sequences.",
        "**`constexpr` and `consteval`**: compile-time computation.",
        "**Coroutines** (C++20): `co_await`, `co_yield`, `co_return` — the suspension model.\nUnderstand what the compiler generates: promise type, coroutine handle, resumption."
      ],
      "code_patterns": [
        {
          "number": 1,
          "name": "RAII file handle",
          "code": "class FileHandle {\n    FILE* f = nullptr;\npublic:\n    explicit FileHandle(const char* path) : f(std::fopen(path, \"rb\")) {\n        if (!f) throw std::system_error(errno, std::generic_category());\n    }\n    ~FileHandle() { if (f) std::fclose(f); }\n    FileHandle(const FileHandle&) = delete;\n    FileHandle& operator=(const FileHandle&) = delete;\n    FileHandle(FileHandle&& o) noexcept : f(o.f) { o.f = nullptr; }\n    FILE* get() const { return f; }\n};"
        },
        {
          "number": 2,
          "name": "enable_shared_from_this (mandatory for async session objects)",
          "code": "class Session : public std::enable_shared_from_this<Session> {\npublic:\n    void Start() {\n        // Capture shared_from_this() — not 'this' — so the object lives\n        // through the entire async chain even if the caller drops their ref\n        auto self = shared_from_this();\n        DoRead(self);\n    }\nprivate:\n    void DoRead(std::shared_ptr<Session> self);\n};"
        },
        {
          "number": 3,
          "name": "std::span for zero-copy passing",
          "code": "bool ParseHeader(std::span<const uint8_t> raw) {\n    if (raw.size() < 12) return false;\n    uint32_t len;\n    std::memcpy(&len, raw.data() + 4, 4);\n    len = ntohl(len);                     // Always convert from network byte order\n    return len <= raw.size() - 8;\n}"
        },
        {
          "number": 4,
          "name": "std::optional as a safe return from a parser",
          "code": "std::optional<uint32_t> ReadU32BE(std::span<const uint8_t>& data) {\n    if (data.size() < 4) return std::nullopt;\n    uint32_t val;\n    std::memcpy(&val, data.data(), 4);\n    data = data.subspan(4);\n    return ntohl(val);\n}"
        },
        {
          "number": 5,
          "name": "Coroutine skeleton (memorize the shape)",
          "code": "#include <coroutine>\nstruct Task {\n    struct promise_type {\n        Task get_return_object() { return {}; }\n        std::suspend_never initial_suspend() { return {}; }\n        std::suspend_never final_suspend() noexcept { return {}; }\n        void return_void() {}\n        void unhandled_exception() { std::terminate(); }\n    };\n};"
        }
      ],
      "swe_skills": [
        "**Compiler warnings as errors**: always compile with `-Wall -Wextra -Werror -Wpedantic`",
        "**Clang-Tidy**: run it on every file. Fix every warning.",
        "**Address Sanitizer (ASAN)**: compile with `-fsanitize=address` during development.\nIt catches use-after-free and buffer overflows at runtime.",
        "**Undefined Behavior Sanitizer (UBSAN)**: `-fsanitize=undefined`. Catches integer\noverflow, misaligned access, null deref.",
        "**`cmake` and `cmake --preset`**: learn to structure a real CMakeLists.txt.",
        "**`git bisect`**: binary search through commits to find where a bug appeared.",
        "**`valgrind --leak-check=full`**: find memory leaks your ASAN misses."
      ],
      "security_angle": [
        "Understand what a **buffer overflow** is at the machine-code level. Study the classic\nstack smash: overwrite the return address, redirect execution.",
        "Understand why **undefined behavior is a security vulnerability**: compilers optimize\naway safety checks if UB is assumed never to happen.",
        "Study **integer overflow** in security contexts: `if (len + 4 > buf.size())` is safe\nonly if `len + 4` cannot wrap around to zero on overflow."
      ],
      "videos": [
        {
          "title": "Search: **\"CppCon 2019 Back to Basics RAII\"** — Kate Gregory",
          "videoId": "0M8UpH0uP5E"
        },
        {
          "title": "Search: **\"CppCon 2021 Back to Basics Smart Pointers\"**",
          "videoId": "xGDLkt-jBJ4"
        },
        {
          "title": "Search: **\"CppCon 2022 C++20 Coroutines\"** — Andreas Fertig",
          "videoId": "J7fYmIlpTFE"
        },
        {
          "title": "Search: **\"C++ Weekly\" channel** (Jason Turner) — watch episodes on move semantics,\n`std::span`, `constexpr`, and structured bindings",
          "videoId": "18c3MTX0PK0"
        },
        {
          "title": "Search: **\"What is undefined behavior C++\"** — any talk from CppCon",
          "videoId": "18c3MTX0PK0"
        }
      ],
      "project": "Build a binary protocol parser. Define your own wire format: `[4-byte magic][4-byte  \nlength][payload]`. Write a parser that rejects malformed input (wrong magic, length  \nexceeding buffer, empty payload) and returns `std::expected<ParsedMsg, ParseError>`  \n(no exceptions). Test it with hand-crafted malformed inputs. Run under ASAN.\n\n---",
      "prerequisites": "",
      "integration_sequence": [],
      "benchmark_targets": []
    },
    {
      "id": 2,
      "title": "Phase 2: Linux Systems Programming",
      "duration": "Weeks 8–13",
      "intro": "You are writing a network node. The OS is your hardware. You must understand every  \nsystem call your code makes.",
      "concepts": [
        "**File descriptors**: everything is a file — sockets, pipes, timers, even `io_uring` rings.",
        "**The socket lifecycle**: `socket()` → `bind()` → `listen()` → `accept()` → `read/write` → `close()`",
        "**`O_NONBLOCK`**: makes `read()`/`write()` return immediately with `EAGAIN` instead of\nblocking. Your reactor depends on this.",
        "**`epoll`**: the Linux event notification system. `epoll_create1()` → `epoll_ctl()` → `epoll_wait()`.",
        "`EPOLLIN`: data available to read",
        "`EPOLLOUT`: socket ready to write (buffer not full)",
        "`EPOLLET`: edge-triggered — fires once per state transition (read vs level-triggered which fires repeatedly)",
        "`EPOLLHUP` / `EPOLLERR`: connection closed or error",
        "**`io_uring`**: a newer Linux interface where you submit I/O operations to a ring buffer\nin shared memory, and the kernel completes them without entering/exiting kernel mode on\nevery call. Dramatically reduces syscall overhead for high-connection servers.",
        "`io_uring_setup()`: creates the ring, returns a file descriptor",
        "`io_uring_register()`: registers buffers/files with the kernel for zero-copy",
        "`io_uring_enter()`: submits SQ entries and/or waits for CQ entries",
        "**`mmap()`**: map a file or anonymous memory into your address space. Used for the 1GB arena.",
        "**`SIGPIPE`**: the signal sent when you write to a closed socket. You must ignore it\n(`SIG_IGN`) or your process terminates silently.",
        "**Endianness conversion**: `htonl()`, `ntohl()`, `htons()`, `ntohs()`. Know when to use each.\nNetwork byte order is big-endian. x86 is little-endian.",
        "**`sendmsg()` / `recvmsg()`**: scatter-gather I/O. Read/write multiple non-contiguous\nbuffers in one syscall (zero-copy-friendly).",
        "**`TCP_NODELAY`**: disables Nagle's algorithm. Required for low-latency P2P nodes."
      ],
      "code_patterns": [
        {
          "number": 1,
          "name": "Create a non-blocking TCP listener",
          "code": "int CreateListener(uint16_t port) {\n    int fd = socket(AF_INET6, SOCK_STREAM | SOCK_NONBLOCK | SOCK_CLOEXEC, 0);\n    if (fd < 0) throw std::system_error(errno, std::generic_category(), \"socket\");\n\n    int opt = 1;\n    setsockopt(fd, SOL_SOCKET, SO_REUSEADDR, &opt, sizeof(opt));\n    setsockopt(fd, SOL_SOCKET, SO_REUSEPORT, &opt, sizeof(opt));\n\n    sockaddr_in6 addr{};\n    addr.sin6_family = AF_INET6;\n    addr.sin6_port = htons(port);\n    addr.sin6_addr = in6addr_any;\n    bind(fd, (sockaddr*)&addr, sizeof(addr));\n    listen(fd, SOMAXCONN);\n    return fd;\n}"
        },
        {
          "number": 2,
          "name": "epoll reactor loop — the core shape to memorize",
          "code": "void RunEpollLoop(int listener_fd) {\n    signal(SIGPIPE, SIG_IGN);  // Never forget this\n\n    int epoll_fd = epoll_create1(EPOLL_CLOEXEC);\n    epoll_event ev{.events = EPOLLIN, .data = {.fd = listener_fd}};\n    epoll_ctl(epoll_fd, EPOLL_CTL_ADD, listener_fd, &ev);\n\n    std::array<epoll_event, 64> events;\n    for (;;) {\n        int n = epoll_wait(epoll_fd, events.data(), events.size(), -1);\n        if (n < 0) {\n            if (errno == EINTR) continue;  // Signal interrupted — retry\n            break;\n        }\n        for (int i = 0; i < n; ++i) {\n            int fd = events[i].data.fd;\n            if (fd == listener_fd) {\n                // Accept loop — drain all pending connections\n                for (;;) {\n                    int client = accept4(listener_fd, nullptr, nullptr,\n                                        SOCK_NONBLOCK | SOCK_CLOEXEC);\n                    if (client < 0) {\n                        if (errno == EAGAIN || errno == EWOULDBLOCK) break;\n                        continue;\n                    }\n                    // Register client with epoll\n                    epoll_event cev{.events = EPOLLIN | EPOLLET, .data = {.fd = client}};\n                    epoll_ctl(epoll_fd, EPOLL_CTL_ADD, client, &cev);\n                }\n            } else {\n                // Handle read/write on client fd\n                HandleClient(epoll_fd, fd, events[i].events);\n            }\n        }\n    }\n}"
        },
        {
          "number": 3,
          "name": "io_uring minimal setup",
          "code": "#include <liburing.h>\nio_uring ring;\nio_uring_setup_params params{};\nparams.flags = IORING_SETUP_SQPOLL;  // Kernel polls SQ — no io_uring_enter() needed for submits\nio_uring_queue_init_params(256, &ring, &params);\n\n// Submit an accept operation\nio_uring_sqe* sqe = io_uring_get_sqe(&ring);\nio_uring_prep_accept(sqe, listener_fd, nullptr, nullptr, SOCK_CLOEXEC);\nsqe->user_data = UINT64_MAX;  // Tag to identify completions\nio_uring_submit(&ring);\n\n// Harvest completions\nio_uring_cqe* cqe;\nio_uring_wait_cqe(&ring, &cqe);\nint result = cqe->res;   // >= 0 = new socket fd, < 0 = -errno\nio_uring_cqe_seen(&ring, cqe);"
        },
        {
          "number": 4,
          "name": "PMR arena allocator setup",
          "code": "#include <memory_resource>\nconstexpr size_t ARENA_SIZE = 1ULL * 1024 * 1024 * 1024;  // 1GB\nvoid* arena_mem = mmap(nullptr, ARENA_SIZE,\n    PROT_READ | PROT_WRITE,\n    MAP_PRIVATE | MAP_ANONYMOUS | MAP_HUGETLB,  // Huge pages reduce TLB pressure\n    -1, 0);\nstd::pmr::monotonic_buffer_resource arena{arena_mem, ARENA_SIZE};\n// Now all allocations from this resource come from the pre-allocated arena\nstd::pmr::vector<uint8_t> buf{&arena};"
        }
      ],
      "swe_skills": [
        "**`strace`**: trace every system call a process makes. `strace -e trace=network ./your_node`",
        "**`perf stat`**: hardware performance counters. Learn to read IPC, cache misses, context switches.",
        "**`ss -tlnp`**: list listening sockets. Know this cold.",
        "**`netstat -an | grep TIME_WAIT`**: diagnose TCP connection exhaustion.",
        "Writing **unit tests for syscall wrappers** using mock fds (use `socketpair()`)."
      ],
      "security_angle": [
        "**File descriptor leaks**: if you `fork()` or `exec()` without `SOCK_CLOEXEC`, child\nprocesses inherit open sockets. Always use `SOCK_CLOEXEC` and `O_CLOEXEC`.",
        "**Slowloris**: a client that sends 1 byte every 9 seconds, holding your connection slot.\nYour io_uring timeout (`IORING_OP_TIMEOUT`) kills this.",
        "**SYN flood**: attacker sends millions of SYN packets, filling your accept backlog.\n`net.ipv4.tcp_syncookies = 1` in sysctl mitigates this at the kernel level."
      ],
      "videos": [
        {
          "title": "Search: **\"io_uring Lord of the io_rings\" CppCon** — Jens Axboe or related",
          "videoId": "i2Wn8nI8S0M"
        },
        {
          "title": "Search: **\"Linux epoll explained\"** — any systems programming channel",
          "videoId": "d1gVv06F5uA"
        },
        {
          "title": "Search: **\"High Performance Networking in C Linux\"**",
          "videoId": "18c3MTX0PK0"
        },
        {
          "title": "Search: **\"Beej's Guide to Network Programming\"** — read the free book, also search his name on YouTube",
          "videoId": "LtXEMwSG5-8"
        }
      ],
      "project": "Build a bare-metal TCP chat server. No Boost.Asio. Just `epoll`. Accepts 100+  \nsimultaneous clients. Broadcasts every received line to all other clients.  \nHandle `EAGAIN`, `EINTR`, and `EPOLLHUP` correctly. Run under ASAN + UBSAN.\n\n---",
      "prerequisites": "",
      "integration_sequence": [],
      "benchmark_targets": []
    },
    {
      "id": 3,
      "title": "Phase 3: Asynchronous Abstraction with Boost.Asio",
      "duration": "Weeks 14–18",
      "intro": "Now you wrap Phase 2 in a production-grade abstraction.",
      "concepts": [
        "**`asio::io_context`**: the event loop. `io_context::run()` processes handlers until empty.\nWith multiple threads calling `run()`, you get a thread pool.",
        "**`asio::ip::tcp::acceptor`**: wraps a listening socket.",
        "**`asio::ip::tcp::socket`**: wraps a connected socket.",
        "**`asio::awaitable<T>`**: the return type of a coroutine that yields to the event loop.",
        "**`co_await asio::async_read(..., asio::use_awaitable)`**: suspends the coroutine,\nreturns the thread to the io_context, resumes when data is ready.",
        "**`asio::strand<Executor>`**: a serialized executor. Handlers posted to a strand\nnever execute concurrently, even with multiple threads.\nThis replaces `std::mutex` for objects owned by a single async chain.",
        "**`asio::co_spawn(executor, coroutine, asio::detached)`**: launch a coroutine.",
        "**`asio::as_tuple(asio::use_awaitable)`**: makes async ops return `(error_code, result)`\ninstead of throwing. Use this on every network operation."
      ],
      "code_patterns": [
        {
          "number": 1,
          "name": "Full coroutine peer handler",
          "code": "#include <asio.hpp>\n#include <asio/awaitable.hpp>\n#include <asio/use_awaitable.hpp>\n\nclass PeerSession : public std::enable_shared_from_this<PeerSession> {\n    asio::ip::tcp::socket socket_;\n    asio::strand<asio::io_context::executor_type> strand_;\n    std::deque<std::vector<uint8_t>> send_queue_;\n    bool write_in_progress_ = false;\n\npublic:\n    explicit PeerSession(asio::ip::tcp::socket s)\n        : socket_(std::move(s))\n        , strand_(asio::make_strand(socket_.get_executor())) {}\n\n    void Start() {\n        asio::co_spawn(strand_, ReadLoop(shared_from_this()), asio::detached);\n    }\n\n    void Send(std::vector<uint8_t> data) {\n        asio::post(strand_, [self = shared_from_this(), d = std::move(data)]() mutable {\n            self->send_queue_.push_back(std::move(d));\n            if (!self->write_in_progress_) self->DoWrite();\n        });\n    }\n\nprivate:\n    asio::awaitable<void> ReadLoop(std::shared_ptr<PeerSession> self) {\n        try {\n            for (;;) {\n                uint32_t len_net;\n                auto [ec, _] = co_await asio::async_read(\n                    socket_, asio::buffer(&len_net, 4),\n                    asio::as_tuple(asio::use_awaitable));\n                if (ec) co_return;\n\n                uint32_t len = ntohl(len_net);\n                if (len == 0 || len > 4 * 1024 * 1024) co_return;  // Reject bad frames\n\n                std::vector<uint8_t> payload(len);\n                auto [ec2, bytes] = co_await asio::async_read(\n                    socket_, asio::buffer(payload),\n                    asio::as_tuple(asio::use_awaitable));\n                if (ec2) co_return;\n\n                OnMessage(std::move(payload));\n            }\n        } catch (...) {\n            // Never let exceptions escape a coroutine\n        }\n    }\n\n    void DoWrite() {\n        if (send_queue_.empty()) { write_in_progress_ = false; return; }\n        write_in_progress_ = true;\n        asio::async_write(socket_, asio::buffer(send_queue_.front()),\n            asio::bind_executor(strand_,\n                [self = shared_from_this()](asio::error_code ec, size_t) {\n                    self->send_queue_.pop_front();\n                    if (!ec) self->DoWrite();\n                }));\n    }\n\n    void OnMessage(std::vector<uint8_t> msg);\n};"
        },
        {
          "number": 2,
          "name": "Acceptor loop",
          "code": "asio::awaitable<void> AcceptLoop(asio::ip::tcp::acceptor& acc) {\n    for (;;) {\n        auto [ec, socket] = co_await acc.async_accept(\n            asio::as_tuple(asio::use_awaitable));\n        if (ec) break;\n        auto session = std::make_shared<PeerSession>(std::move(socket));\n        session->Start();\n    }\n}"
        },
        {
          "number": 3,
          "name": "io_context thread pool",
          "code": "asio::io_context ioc{std::thread::hardware_concurrency()};\nauto work = asio::make_work_guard(ioc);  // Prevent io_context from exiting when idle\nstd::vector<std::thread> pool;\nfor (int i = 0; i < std::thread::hardware_concurrency(); ++i)\n    pool.emplace_back([&]{ ioc.run(); });"
        }
      ],
      "swe_skills": [
        "Understanding **handler memory allocation** in Asio: every async operation allocates\na handler. Use `asio::recycling_allocator` for the hot path.",
        "**Cancellation**: `asio::cancellation_signal` + `asio::bind_cancellation_slot()`\nfor clean shutdown of long-running coroutines.",
        "Writing **integration tests** that simulate network delays using `asio::steady_timer`."
      ],
      "security_angle": [
        "**Unlimited connection acceptance**: your `AcceptLoop` must track active connection\ncount and reject with `close()` when you exceed a limit (e.g., 10,000 peers).",
        "**Read timeout**: wrap every `async_read` with `asio::steady_timer`. If the timer\nfires before the read completes, cancel the socket."
      ],
      "videos": [
        {
          "title": "Search: **\"Asio C++ Networking and Coroutines CppCon\"**",
          "videoId": "J7fYmIlpTFE"
        },
        {
          "title": "Search: **\"C++20 Coroutines Asio Tutorial\"** — Asio author Christopher Kohlhoff has talks",
          "videoId": "J7fYmIlpTFE"
        },
        {
          "title": "Search: **\"CppCon Networking TS coroutines\"**",
          "videoId": "J7fYmIlpTFE"
        }
      ],
      "project": "Rebuild Phase 2's chat server using Asio coroutines. Add: a 5-second read timeout  \nthat disconnects idle clients, a per-client send queue with a strand, and a 500-client  \nconnection limit. Run under ThreadSanitizer (`-fsanitize=thread`).\n\n---",
      "prerequisites": "",
      "integration_sequence": [],
      "benchmark_targets": []
    },
    {
      "id": 4,
      "title": "Phase 4: Serialization and Network Protocol Design",
      "duration": "Weeks 19–22",
      "intro": "### Concepts to internalize\n\n- **FlatBuffers**: Google's zero-copy serialization. The schema compiles to C++ code.  \n  Accessing a field on a FlatBuffer object is a pointer arithmetic operation — no parsing.\n- **`flatbuffers::Verifier`**: before you trust a FlatBuffer's offsets, you MUST call  \n  `Verifier.VerifyBuffer<YourTable>()`. An unverified FlatBuffer is a remote code  \n  execution vulnerability if any offset points outside the buffer.\n- **Yamux framing**: the 12-byte header sits at the front of every logical stream frame.  \n  You parse the header first, then read exactly `length` bytes for the payload.\n- **Length-prefixed framing**: the universal pattern for message-oriented protocols over TCP:  \n  `[4-byte big-endian length][payload of exactly that many bytes]`.\n- **Canonical encoding**: for cryptographically signed data, every field must have  \n  exactly one valid wire encoding. No optional whitespace, no reordering. If two  \n  serializations of the same logical message differ by one byte, their hashes differ.",
      "concepts": [],
      "code_patterns": [
        {
          "number": 1,
          "name": "FlatBuffer verifier (mandatory before any deserialization)",
          "code": "bool ProcessFrame(std::span<const uint8_t> raw) {\n    // Always verify before accessing any field\n    flatbuffers::Verifier verifier(raw.data(), raw.size());\n    if (!Aether::Schemas::VerifyMessageBuffer(verifier)) {\n        // This is not a parse error — this is an attack. Score the peer.\n        peer.Misbehave(100, \"flatbuffer verification failed\");\n        return false;\n    }\n    auto* msg = Aether::Schemas::GetMessage(raw.data());\n    // Now safe to access msg->stream_type(), msg->payload(), etc.\n    return Dispatch(msg);\n}"
        },
        {
          "number": 2,
          "name": "Yamux header parse",
          "code": "struct YamuxHeader {\n    uint8_t  version;\n    uint8_t  type;\n    uint16_t flags;    // SYN=0x1, ACK=0x2, FIN=0x4, RST=0x8\n    uint32_t stream_id;\n    uint32_t length;\n};\n\nstd::optional<YamuxHeader> ParseYamuxHeader(std::span<const uint8_t> raw) {\n    if (raw.size() < 12) return std::nullopt;\n    YamuxHeader h;\n    h.version   = raw[0];\n    h.type      = raw[1];\n    h.flags     = (uint16_t(raw[2]) << 8) | raw[3];\n    h.stream_id = (uint32_t(raw[4]) << 24) | (uint32_t(raw[5]) << 16) |\n                  (uint32_t(raw[6]) << 8)  | raw[7];\n    h.length    = (uint32_t(raw[8]) << 24) | (uint32_t(raw[9]) << 16) |\n                  (uint32_t(raw[10]) << 8) | raw[11];\n    if (h.version != 0) return std::nullopt;\n    return h;\n}"
        },
        {
          "number": 3,
          "name": "canonical serialization (for signing)",
          "code": "// Use a fixed-layout struct with explicit endian conversion, not FlatBuffers\nstruct [[gnu::packed]] WireTransaction {\n    uint32_t version_be;    // big-endian\n    uint32_t input_count_be;\n    uint32_t output_count_be;\n    uint32_t locktime_be;\n};\n// Serialize: write fields in fixed order, fixed size, no padding\nstd::vector<uint8_t> Serialize(const Transaction& tx) {\n    std::vector<uint8_t> buf;\n    auto push_u32 = [&](uint32_t v) {\n        v = htonl(v);\n        auto* p = reinterpret_cast<uint8_t*>(&v);\n        buf.insert(buf.end(), p, p + 4);\n    };\n    push_u32(tx.version);\n    push_u32(tx.vin.size());\n    for (auto& in : tx.vin) {\n        buf.insert(buf.end(), in.txid.begin(), in.txid.end());  // 32 bytes\n        push_u32(in.vout);\n        push_u32(in.sig.size());\n        buf.insert(buf.end(), in.sig.begin(), in.sig.end());\n    }\n    // ... outputs, locktime\n    return buf;\n}"
        }
      ],
      "swe_skills": [
        "Writing a **FlatBuffers schema** (`.fbs` file) and running `flatc` to generate C++ headers.",
        "**Protocol versioning**: how to add fields to a wire format without breaking old nodes.\nFlatBuffers handles this with default values; understand the rules.",
        "**Differential fuzzing**: run two parsers on the same input, confirm identical output."
      ],
      "security_angle": [
        "**Integer overflow in length fields**: `uint32_t len = msg->length()` then\n`buf.resize(len + HEADER_SIZE)` — if `len` is `UINT32_MAX`, the addition wraps to a\ntiny number and the subsequent write overflows. Always check: `if (len > MAX_MSG_SIZE)`.",
        "**The verifier is not optional**: study CVE-2021-9800 (FlatBuffers exploit) to\nunderstand what happens when you skip it."
      ],
      "videos": [
        {
          "title": "Search: **\"FlatBuffers explained Google developers\"**",
          "videoId": "L7c9H8_Ppx0"
        },
        {
          "title": "Search: **\"Binary protocol design CppCon\"**",
          "videoId": "T9mN1y8P0Q0"
        },
        {
          "title": "Search: **\"Protocol Buffers vs FlatBuffers vs Cap'n Proto\"** — any comparison talk",
          "videoId": "L7c9H8_Ppx0"
        }
      ],
      "project": "Define a FlatBuffers schema with three message types (Ping, ChatMessage, Transaction).  \nBuild a framed TCP server that reads Yamux-framed FlatBuffers, verifies each, dispatches  \nto a handler, and responds. Fuzz the parser with libFuzzer. Fix every crash.\n\n---",
      "prerequisites": "",
      "integration_sequence": [],
      "benchmark_targets": []
    },
    {
      "id": 5,
      "title": "Phase 5: Distributed Systems and P2P Networking",
      "duration": "Weeks 23–29",
      "intro": "### Concepts to internalize\n\n- **Kademlia DHT**: a distributed key-value store where nodes are identified by 256-bit  \n  IDs. XOR distance determines routing. No central authority.\n  - XOR distance: `d(a,b) = a XOR b`. It is symmetric and satisfies the triangle inequality.\n  - k-buckets: each bucket holds at most k=20 peers whose XOR distance falls in a specific  \n    bit range from your own ID.\n  - Lookup complexity: O(log n) hops to find any node in a network of n nodes.\n- **GossipSub**: a publish-subscribe protocol for P2P meshes.\n  - Peers subscribe to topics and form a sparse mesh (D=6 connections per topic).\n  - Message forwarding is epidemic: each peer forwards to all mesh members except sender.\n  - Duplicate suppression: every peer maintains a seen-cache of recent message IDs.\n  - Peer scoring prevents spam and lazy peers from staying in the mesh.\n- **DHT vs GossipSub**: DHT is for finding nodes/data. GossipSub is for broadcasting data  \n  to all subscribers of a topic. They serve different functions. Use both.\n- **Eclipse attack**: when all of a node's connections are controlled by an attacker,  \n  the node sees only attacker-provided data and is eclipsed from the real network.\n- **Sybil attack**: an attacker creates millions of fake identities to outvote or flood real nodes.",
      "concepts": [],
      "code_patterns": [
        {
          "number": 1,
          "name": "XOR distance and bucket index",
          "code": "using NodeId = std::array<uint8_t, 32>;\n\nNodeId XorDistance(const NodeId& a, const NodeId& b) {\n    NodeId d;\n    for (size_t i = 0; i < 32; ++i) d[i] = a[i] ^ b[i];\n    return d;\n}\n\n// Which k-bucket does this peer belong to?\n// = position of the most significant bit in the XOR distance\nint BucketIndex(const NodeId& local, const NodeId& peer) {\n    NodeId dist = XorDistance(local, peer);\n    for (int b = 0; b < 32; ++b) {\n        if (dist[b] == 0) continue;\n        return b * 8 + __builtin_clz(dist[b]) - (sizeof(unsigned) - 1) * 8;\n    }\n    return 255;  // Same ID as self — should not happen\n}"
        },
        {
          "number": 2,
          "name": "k-bucket with LRS eviction",
          "code": "struct KBucket {\n    static constexpr size_t K = 20;\n    std::deque<PeerInfo> peers;  // front = least-recently-seen\n\n    bool TryInsert(PeerInfo newcomer, auto ping_fn) {\n        // Already known? Move to back (most-recently-seen).\n        auto it = std::ranges::find_if(peers, [&](auto& p){ return p.id == newcomer.id; });\n        if (it != peers.end()) { peers.erase(it); peers.push_back(newcomer); return true; }\n        if (peers.size() < K)  { peers.push_back(newcomer); return true; }\n        // Full: ping LRS. If dead, replace. If alive, discard newcomer.\n        // ping_fn returns true if peer responds.\n        if (!ping_fn(peers.front())) { peers.pop_front(); peers.push_back(newcomer); return true; }\n        return false;  // LRS is alive; newcomer discarded (Kademlia spec)\n    }\n};"
        },
        {
          "number": 3,
          "name": "GossipSub seen-cache (lock-free using atomic operations)",
          "code": "class SeenCache {\n    static constexpr size_t CAPACITY = 10'000;\n    std::array<std::atomic<uint64_t>, CAPACITY> slots{};\npublic:\n    // Returns true if the ID is novel (not seen before)\n    bool InsertIfNovel(uint64_t msg_id) {\n        size_t idx = msg_id % CAPACITY;\n        uint64_t expected = 0;\n        // CAS: if slot is empty (0), store msg_id and return true (novel)\n        if (slots[idx].compare_exchange_strong(expected, msg_id,\n                std::memory_order_acq_rel)) return true;\n        return expected != msg_id;  // Collision: treat as novel but imprecise\n    }\n};"
        },
        {
          "number": 4,
          "name": "Peer scoring update",
          "code": "struct PeerScore {\n    double p1_time_connected;      // Seconds connected (capped)\n    double p2_first_delivery;      // Valid messages delivered first\n    double p3_mesh_delivery;       // Messages delivered within mesh\n    double p4_misbehavior;         // Invalid sigs, timeouts, protocol violations\n\n    static constexpr double W1 = 0.5, W2 = 2.0, W3 = 1.0, W4 = -10.0;\n\n    double Total() const {\n        return W1*p1_time_connected + W2*p2_first_delivery +\n               W3*p3_mesh_delivery + W4*p4_misbehavior;\n    }\n    bool ShouldDisconnect() const { return Total() < -100.0; }\n};"
        }
      ],
      "swe_skills": [
        "**State machine modeling**: draw a finite state machine for peer lifecycle\n(Connecting → Handshaking → Active → Draining → Closed). Implement it as a `std::variant`.",
        "**Deterministic simulation testing**: run two nodes in the same process connected\nvia `socketpair()` to test the full protocol without a real network.",
        "**Wireshark**: capture and decode your own protocol frames."
      ],
      "security_angle": [
        "**Eclipse defense**: maintain a per-subnet connection counter. If more than 4 connections\ncome from the same /24, reject new ones from that subnet.",
        "**Sybil defense**: proof-of-work on peer IDs. A valid node ID must have its\nSHA-256 hash start with N zero bits. This makes generating millions of IDs expensive.",
        "**Routing table poisoning**: validate that a node's reported ID actually matches\nthe public key they authenticate with. Never trust a self-reported ID."
      ],
      "videos": [
        {
          "title": "Search: **\"Kademlia: A Peer-to-Peer Information System\"** — original paper walkthrough",
          "videoId": "w95qY3w8n5w"
        },
        {
          "title": "Search: **\"How Bitcoin P2P network works\"** — any technical breakdown",
          "videoId": "5H37wKOp7A8"
        },
        {
          "title": "Search: **\"GossipSub libp2p protocol\"** — Protocol Labs talks",
          "videoId": "DR_SIGNAL"
        },
        {
          "title": "Search: **\"Distributed systems MIT 6.824\"** — Robert Morris lectures (full course on YouTube)",
          "videoId": "cQP8WApzIQQ"
        }
      ],
      "project": "Build a two-process Kademlia DHT. Process A stores a value under key K.  \nProcess B, knowing only Process A's address, finds that value using FIND_NODE  \nand FIND_VALUE RPCs. Add a third process C that tries to poison A's routing  \ntable with a fake ID. Verify C's poisoning attempt is rejected.\n\n---",
      "prerequisites": "",
      "integration_sequence": [],
      "benchmark_targets": []
    },
    {
      "id": 6,
      "title": "Phase 6: Applied Cryptography",
      "duration": "Weeks 30–37",
      "intro": "This is the longest phase. Cryptography done wrong is worse than no cryptography.",
      "concepts": [
        "**Symmetric encryption** (AEAD): encrypts and authenticates in one operation.\nChaCha20-Poly1305 is the primitive. It takes a key (32 bytes), a nonce (12 bytes),\na plaintext, and optional associated data. The output is ciphertext + 16-byte tag.\nDecryption fails (returns error) if the tag doesn't match.",
        "**Key nonce reuse is catastrophic**: reusing the same (key, nonce) pair for two\ndifferent plaintexts with ChaCha20 allows an attacker to XOR the ciphertexts\nand cancel the keystream, recovering both plaintexts. The Double Ratchet prevents this\nby generating a new unique message key for every single message.",
        "**X25519**: Diffie-Hellman key exchange on Curve25519. Alice has `(a_priv, a_pub)`,\nBob has `(b_priv, b_pub)`. Shared secret = `X25519(a_priv, b_pub)` = `X25519(b_priv, a_pub)`.",
        "**Ed25519**: digital signature scheme. `sign(private_key, message)` → 64-byte signature.\n`verify(public_key, message, signature)` → bool.",
        "**HKDF**: a key derivation function. Takes input key material (not necessarily uniform),\na salt, and a context string, produces uniform pseudorandom output bytes.",
        "**X3DH key agreement**: lets you establish a shared secret with an offline peer using\ntheir pre-published key bundle. The result is identical to what the offline peer will\ncompute when they come online.",
        "**Double Ratchet**: maintains two alternating KDF chains. The DH ratchet heals the\nsession after compromise. The symmetric ratchet generates per-message keys.\nForward secrecy: old keys are deleted immediately after use.\nPost-compromise security: even if current keys are leaked, future messages are safe\nonce the DH ratchet turns.",
        "**`sodium_memzero()`**: securely clears memory. `memset()` can be optimized out by\nthe compiler because the memory is \"never read again.\" `sodium_memzero()` is barrier-\nprotected and guaranteed to execute.",
        "**Merkle trees**: a binary tree where every leaf is a hash of data, every internal\nnode is a hash of its two children, and the root is a commitment to all the data.\nA Merkle proof of inclusion is O(log n) hashes."
      ],
      "code_patterns": [
        {
          "number": 1,
          "name": "AEAD encrypt/decrypt with ChaCha20-Poly1305",
          "code": "std::vector<uint8_t> Encrypt(const std::array<uint8_t,32>& key,\n                              const std::array<uint8_t,12>& nonce,\n                              std::span<const uint8_t> plaintext,\n                              std::span<const uint8_t> ad = {}) {\n    std::vector<uint8_t> ct(plaintext.size() + crypto_aead_chacha20poly1305_ietf_ABYTES);\n    unsigned long long ct_len;\n    crypto_aead_chacha20poly1305_ietf_encrypt(\n        ct.data(), &ct_len,\n        plaintext.data(), plaintext.size(),\n        ad.data(), ad.size(),\n        nullptr,    // nsec — unused\n        nonce.data(), key.data());\n    ct.resize(ct_len);\n    return ct;\n}\n\nbool Decrypt(const std::array<uint8_t,32>& key,\n             const std::array<uint8_t,12>& nonce,\n             std::span<const uint8_t> ciphertext,\n             std::vector<uint8_t>& out,\n             std::span<const uint8_t> ad = {}) {\n    out.resize(ciphertext.size());\n    unsigned long long pt_len;\n    int rc = crypto_aead_chacha20poly1305_ietf_decrypt(\n        out.data(), &pt_len,\n        nullptr,\n        ciphertext.data(), ciphertext.size(),\n        ad.data(), ad.size(),\n        nonce.data(), key.data());\n    if (rc != 0) return false;\n    out.resize(pt_len);\n    return true;\n}"
        },
        {
          "number": 2,
          "name": "X25519 key exchange",
          "code": "struct X25519KeyPair {\n    std::array<uint8_t, crypto_scalarmult_SCALARBYTES> priv;\n    std::array<uint8_t, crypto_scalarmult_BYTES>       pub;\n\n    static X25519KeyPair Generate() {\n        X25519KeyPair kp;\n        crypto_scalarmult_base(kp.pub.data(), kp.priv.data());  // pub = G * priv\n        return kp;\n    }\n};\nstd::array<uint8_t,32> DH(const std::array<uint8_t,32>& priv,\n                           const std::array<uint8_t,32>& their_pub) {\n    std::array<uint8_t,32> shared;\n    crypto_scalarmult(shared.data(), priv.data(), their_pub.data());\n    return shared;\n}"
        },
        {
          "number": 3,
          "name": "Double Ratchet symmetric chain step",
          "code": "struct ChainStep {\n    std::array<uint8_t,32> next_chain_key;\n    std::array<uint8_t,32> message_key;\n};\nChainStep RatchetChain(const std::array<uint8_t,32>& chain_key) {\n    ChainStep out;\n    // Message key: HMAC-SHA256(chain_key, 0x01)\n    crypto_auth_hmacsha256_state s;\n    crypto_auth_hmacsha256_init(&s, chain_key.data(), 32);\n    uint8_t tag = 0x01;\n    crypto_auth_hmacsha256_update(&s, &tag, 1);\n    crypto_auth_hmacsha256_final(&s, out.message_key.data());\n    // Next chain key: HMAC-SHA256(chain_key, 0x02)\n    crypto_auth_hmacsha256_init(&s, chain_key.data(), 32);\n    tag = 0x02;\n    crypto_auth_hmacsha256_update(&s, &tag, 1);\n    crypto_auth_hmacsha256_final(&s, out.next_chain_key.data());\n    // CRITICAL: erase the input chain key immediately\n    sodium_memzero(const_cast<uint8_t*>(chain_key.data()), 32);\n    return out;\n}"
        },
        {
          "number": 4,
          "name": "X3DH initiation (Bob reaches offline Alice)",
          "code": "struct X3DHResult {\n    std::array<uint8_t,32> shared_key;\n    std::array<uint8_t,32> ephemeral_pub;\n    uint32_t opk_id;\n};\nX3DHResult InitiateX3DH(const X25519KeyPair& my_identity,\n                          const X3DHBundle& their_bundle) {\n    X25519KeyPair ek = X25519KeyPair::Generate();  // Fresh ephemeral key\n\n    // Four DH computations — XOR cancel if any key is reused\n    auto dh1 = DH(ek.priv,          their_bundle.spk);\n    auto dh2 = DH(my_identity.priv, their_bundle.ik);\n    auto dh3 = DH(ek.priv,          their_bundle.ik);\n    auto dh4 = DH(ek.priv,          their_bundle.opk);\n\n    // Concatenate: 128 bytes of DH output\n    std::vector<uint8_t> ikm;\n    ikm.insert(ikm.end(), dh1.begin(), dh1.end());\n    ikm.insert(ikm.end(), dh2.begin(), dh2.end());\n    ikm.insert(ikm.end(), dh3.begin(), dh3.end());\n    ikm.insert(ikm.end(), dh4.begin(), dh4.end());\n\n    // HKDF to derive shared secret\n    X3DHResult r;\n    crypto_kdf_derive_from_key(r.shared_key.data(), 32, 1, \"X3DH____\", ikm.data());\n    r.ephemeral_pub = ek.pub;\n    r.opk_id = their_bundle.opk_id;\n\n    // Erase ephemeral private key immediately\n    sodium_memzero(ek.priv.data(), ek.priv.size());\n    return r;\n}"
        },
        {
          "number": 5,
          "name": "Ed25519 sign/verify",
          "code": "void SignMessage(const std::array<uint8_t,64>& signing_key,  // 64 bytes = priv+pub\n                  std::span<const uint8_t> msg,\n                  std::array<uint8_t,64>& sig_out) {\n    crypto_sign_ed25519_detached(sig_out.data(), nullptr, msg.data(), msg.size(), signing_key.data());\n}\nbool VerifySignature(const std::array<uint8_t,32>& verify_key,\n                      std::span<const uint8_t> msg,\n                      const std::array<uint8_t,64>& sig) {\n    return crypto_sign_ed25519_verify_detached(sig.data(), msg.data(), msg.size(), verify_key.data()) == 0;\n}"
        }
      ],
      "swe_skills": [
        "**Key lifecycle management**: create → use → rotate → zeroize. Document which keys\nexist at which moment and which code paths touch them.",
        "**Constant-time comparisons**: never use `memcmp()` for comparing MACs or signatures.\nUse `sodium_memcmp()` or `crypto_verify_32()` to prevent timing side-channels.",
        "**Threat modeling for cryptographic systems**: draw a diagram of every secret that\nexists, who can access it, and what happens if it leaks."
      ],
      "security_angle": [
        "**Nonce reuse**: the most common real-world failure in AEAD deployments. The Double\nRatchet's per-message keys make nonce reuse impossible by design.",
        "**Key commitment attacks**: some AEAD schemes allow a ciphertext to decrypt under two\ndifferent keys. ChaCha20-Poly1305 is vulnerable; mitigate by hashing the key into AD.",
        "**Side-channel attacks**: `if (computed_mac[i] != expected_mac[i]) return false;` leaks\ntiming information. Use `sodium_memcmp()`.",
        "**Cold-boot attacks**: encryption keys in RAM can be recovered if an attacker gets\nphysical access to powered-off hardware. `sodium_memzero()` + `sodium_mlock()` mitigate."
      ],
      "videos": [
        {
          "title": "Search: **\"Double Ratchet Algorithm explained\"** — any Signal Protocol talk",
          "videoId": "DR_SIGNAL"
        },
        {
          "title": "Search: **\"X3DH Extended Triple Diffie-Hellman Signal\"**",
          "videoId": "DR_SIGNAL"
        },
        {
          "title": "Search: **\"Cryptography 1 Stanford Coursera Dan Boneh\"** — free on YouTube, essential",
          "videoId": "18c3MTX0PK0"
        },
        {
          "title": "Search: **\"ChaCha20 Poly1305 explained\"**",
          "videoId": "T97y02KOp20"
        },
        {
          "title": "Search: **\"Applied Cryptography Christoph Thalheim\"** — CppCon talks",
          "videoId": "18c3MTX0PK0"
        },
        {
          "title": "Search: **\"What is a Merkle tree\"** — MIT blockchain course",
          "videoId": "18c3MTX0PK0"
        }
      ],
      "project": "Build a two-process E2EE chat system. Process A generates key bundles and publishes  \nthem. Process B performs X3DH to derive a shared key. Both initialize Double Ratchet  \nsessions. Exchange 10 messages in each direction. Verify that recovering a message key  \nfrom memory does NOT allow decrypting future messages (forward secrecy). Zeroize all  \nintermediate keys with `sodium_memzero()` and verify with a memory debugger.\n\n---",
      "prerequisites": "",
      "integration_sequence": [],
      "benchmark_targets": []
    },
    {
      "id": 7,
      "title": "Phase 7: UTXO Consensus and Blockchain Ledger",
      "duration": "Weeks 38–44",
      "intro": "### Concepts to internalize\n\n- **UTXO model**: there are no accounts. Value exists as discrete \"coins\" (UTXOs).  \n  A transaction consumes some UTXOs (inputs) and creates new UTXOs (outputs).  \n  The sum of input values must be >= sum of output values. The difference is the fee.\n- **Double-spend**: trying to spend the same UTXO twice. Prevented by checking the  \n  UTXO set before accepting a transaction.\n- **Mempool**: the set of valid, unconfirmed transactions waiting to be included in a block.  \n  Ordered by fee density (fee / byte). Miners/validators take the highest-density first.\n- **Chain reorganization (reorg)**: when a competing chain branch becomes the heaviest,  \n  you must roll back all blocks from the current tip to the common ancestor, then apply  \n  the new branch. This is the hardest correctness problem in the system.\n- **Heaviest chain rule**: the valid chain with the most accumulated proof-of-work wins.  \n  Not the longest chain — the heaviest.\n- **Consensus vs policy**: consensus rules are enforced by every node (if you violate  \n  them, your block is rejected). Policy rules are local (e.g., mempool size cap, min fee).",
      "concepts": [],
      "code_patterns": [
        {
          "number": 1,
          "name": "Transaction validation pipeline",
          "code": "enum class ValidationResult { OK, STRUCTURAL_ERROR, DOUBLE_SPEND,\n                               INVALID_SIGNATURE, INFLATION };\n\nValidationResult ValidateTx(const Transaction& tx, const UTXOSet& utxos) {\n    // Step 1: Structural checks\n    if (tx.vin.empty() || tx.vout.empty()) return ValidationResult::STRUCTURAL_ERROR;\n    size_t tx_size = EstimateSize(tx);\n    if (tx_size > 100'000) return ValidationResult::STRUCTURAL_ERROR;  // 100KB limit\n    for (auto& out : tx.vout) {\n        if (out.amount == 0) return ValidationResult::STRUCTURAL_ERROR;\n        if (out.amount > MAX_SUPPLY)   return ValidationResult::STRUCTURAL_ERROR;\n    }\n\n    // Step 2: Double-spend check\n    uint64_t total_in = 0;\n    std::unordered_set<OutPoint> seen_inputs;\n    for (auto& in : tx.vin) {\n        OutPoint op{in.txid, in.vout};\n        if (!seen_inputs.insert(op).second) return ValidationResult::DOUBLE_SPEND;  // Same-tx double-spend\n        auto coin = utxos.GetCoin(op);\n        if (!coin) return ValidationResult::DOUBLE_SPEND;  // UTXO doesn't exist or already spent\n        total_in += coin->amount;\n    }\n\n    // Step 3: Signature validation\n    for (size_t i = 0; i < tx.vin.size(); ++i) {\n        auto coin = utxos.GetCoin({tx.vin[i].txid, tx.vin[i].vout});\n        auto sighash = ComputeSigHash(tx, i);  // Hash of the tx with this input's commitment\n        if (!VerifySignature(coin->pubkey_hash, sighash, tx.vin[i].sig))\n            return ValidationResult::INVALID_SIGNATURE;\n    }\n\n    // Step 4: Inflation check\n    uint64_t total_out = 0;\n    for (auto& out : tx.vout) total_out += out.amount;\n    if (total_out > total_in) return ValidationResult::INFLATION;\n\n    return ValidationResult::OK;\n}"
        },
        {
          "number": 2,
          "name": "Chain reorganization (the hard one — memorize the shape)",
          "code": "bool Reorganize(BlockIndex* new_tip, BlockIndex* current_tip, ChainState& state) {\n    // Find common ancestor\n    BlockIndex* fork = FindCommonAncestor(new_tip, current_tip);\n    if (!fork) return false;\n\n    // Collect blocks to disconnect (current chain after fork point)\n    std::vector<Block> to_disconnect;\n    for (auto* b = current_tip; b != fork; b = b->prev)\n        to_disconnect.push_back(LoadBlock(b->hash));\n\n    // Collect blocks to connect (new chain after fork point)\n    std::vector<Block> to_connect;\n    for (auto* b = new_tip; b != fork; b = b->prev)\n        to_connect.push_back(LoadBlock(b->hash));\n    std::ranges::reverse(to_connect);\n\n    // Save checkpoint in case we need to abort\n    auto saved_utxo_root = state.utxo_cache.CurrentRoot();\n\n    // Disconnect old blocks: un-spend outputs, un-create outputs\n    for (auto& block : to_disconnect) {\n        if (!DisconnectBlock(block, state)) {\n            // Restore checkpoint and abort\n            state.utxo_cache.RestoreRoot(saved_utxo_root);\n            return false;\n        }\n        // Re-inject block's transactions into mempool\n        for (auto& tx : block.txs) mempool.AddTx(tx);\n    }\n\n    // Connect new blocks: validate and apply each\n    for (auto& block : to_connect) {\n        if (!ConnectBlock(block, state)) {\n            // Validation failure: abort, restore, ban the peer\n            state.utxo_cache.RestoreRoot(saved_utxo_root);\n            BanPeer(source_peer_id);\n            return false;\n        }\n        // Remove these txs from mempool (they're now confirmed)\n        for (auto& tx : block.txs) mempool.RemoveTx(tx.txid);\n    }\n    return true;\n}"
        },
        {
          "number": 3,
          "name": "Mempool fee-density ordering (multi-index)",
          "code": "#include <boost/multi_index_container.hpp>\n#include <boost/multi_index/indexed_by.hpp>\n#include <boost/multi_index/ordered_index.hpp>\nstruct FeeDensityKey {\n    double operator()(const MempoolEntry& e) const {\n        return double(e.fee) / double(e.vsize);\n    }\n};\nusing MempoolIndex = boost::multi_index_container<\n    MempoolEntry,\n    boost::multi_index::indexed_by<\n        boost::multi_index::hashed_unique<\n            boost::multi_index::member<MempoolEntry, TxId, &MempoolEntry::txid>>,\n        boost::multi_index::ordered_non_unique<FeeDensityKey>\n    >\n>;"
        }
      ],
      "swe_skills": [
        "**State rollback design**: before any destructive state mutation, snapshot the old state\nor use a journal (like RocksDB's WriteBatch) so you can restore on failure.",
        "**Property-based testing**: use a library like RapidCheck to generate random transaction\ngraphs and verify the validator accepts/rejects correctly.",
        "**Consensus test vectors**: take Bitcoin's test vectors (from `test/functional/`) and\nrun them through your validator. Your results must match Bitcoin's."
      ],
      "security_angle": [
        "**Time-lock bypass**: a transaction with `locktime` in the future must be rejected if\nincluded in a block before that time. Always check `locktime` against block height/time.",
        "**Coinbase maturity**: freshly minted coins must not be spendable for 100 blocks.\nWithout this check, a reorg can cause double-spends of coinbase outputs.",
        "**Block witholding**: a miner finds a valid block but withholds it to mine on top\nsecretly, then releases both blocks to cause a reorg. Detect via block timestamp analysis."
      ],
      "videos": [
        {
          "title": "Search: **\"Bitcoin UTXO model explained\"** — Andreas Antonopoulos",
          "videoId": "L7mF2v8A0P0"
        },
        {
          "title": "Search: **\"Bitcoin Script explained\"**",
          "videoId": "18c3MTX0PK0"
        },
        {
          "title": "Search: **\"Chain reorganization bitcoin\"** — any technical talk",
          "videoId": "Reorg_Block"
        },
        {
          "title": "Search: **\"MIT 15.S12 Bitcoin Blockchain lecture\"**",
          "videoId": "18c3MTX0PK0"
        }
      ],
      "project": "Build a single-process UTXO ledger. Create genesis block. Process 5 blocks with  \ntransactions. Force a reorg: present a competing chain of length 3 that branches  \nat block 2. Verify the UTXO set state after reorg matches manual calculation.  \nTest the double-spend rejection path. Test the inflation rejection path.\n\n---",
      "prerequisites": "",
      "integration_sequence": [],
      "benchmark_targets": []
    },
    {
      "id": 8,
      "title": "Phase 8: RocksDB and Persistent Storage",
      "duration": "Weeks 45–48",
      "intro": "### Concepts to internalize\n\n- **LSM-tree**: write-optimized tree structure. Writes go to an in-memory MemTable.  \n  When full, MemTable flushes to an L0 SST file. Background compaction merges  \n  SST files, maintaining sort order and removing deletions.\n- **Write-Ahead Log (WAL)**: every write is logged to a sequential file before  \n  being applied. On crash, RocksDB replays the WAL to reconstruct the MemTable.\n- **Column Families (CF)**: separate key-value spaces within one DB instance.  \n  Each CF has its own MemTable and SST files but shares the WAL and block cache.\n- **`WriteBatch`**: atomically write multiple keys (possibly across CFs) in one operation.  \n  Either all succeed or none do.\n- **Bloom filter**: a probabilistic data structure that answers \"is this key definitely  \n  absent?\" in O(1). Eliminates disk reads for UTXO lookups of spent outputs.\n- **Snapshot**: a point-in-time view of the DB. Gets and iterators against a snapshot see  \n  the state at snapshot creation time, regardless of concurrent writes.",
      "concepts": [],
      "code_patterns": [
        {
          "number": 1,
          "name": "Open DB with multiple column families",
          "code": "rocksdb::DB* db;\nstd::vector<rocksdb::ColumnFamilyHandle*> handles;\n\nrocksdb::Options opts;\nopts.create_if_missing = true;\nopts.create_missing_column_families = true;\nopts.IncreaseParallelism(std::thread::hardware_concurrency());\n\nrocksdb::BlockBasedTableOptions tbl;\ntbl.filter_policy.reset(rocksdb::NewBloomFilterPolicy(10, false));\nopts.table_factory.reset(rocksdb::NewBlockBasedTableFactory(tbl));\n\nstd::vector<rocksdb::ColumnFamilyDescriptor> cfs = {\n    {rocksdb::kDefaultColumnFamilyName, {}},\n    {\"utxo\",     {}},\n    {\"messages\", {}},\n    {\"metadata\", {}},\n    {\"state_channels\", {}},\n};\nauto s = rocksdb::DB::Open(opts, \"/data/aether\", cfs, &handles, &db);\nassert(s.ok());\n\nauto* utxo_cf    = handles[1];\nauto* msg_cf     = handles[2];\nauto* meta_cf    = handles[3];"
        },
        {
          "number": 2,
          "name": "Atomic multi-CF write (consensus critical — sync=true)",
          "code": "bool CommitBlock(const Block& block, const UTXODiff& diff) {\n    rocksdb::WriteBatch batch;\n    // Add new UTXOs\n    for (auto& [op, coin] : diff.created) {\n        batch.Put(utxo_cf, SerializeKey(op), SerializeCoin(coin));\n    }\n    // Remove spent UTXOs\n    for (auto& op : diff.spent) {\n        batch.Delete(utxo_cf, SerializeKey(op));\n    }\n    // Store block header in metadata\n    batch.Put(meta_cf, SerializeKey(block.hash), SerializeHeader(block.header));\n\n    rocksdb::WriteOptions wo;\n    wo.sync = true;  // fsync — guarantees durability before returning\n    auto s = db->Write(wo, &batch);\n    return s.ok();\n}"
        },
        {
          "number": 3,
          "name": "UTXO point lookup with snapshot (reads consistent view)",
          "code": "std::optional<Coin> GetCoin(const OutPoint& op) {\n    auto* snap = db->GetSnapshot();\n    rocksdb::ReadOptions ro;\n    ro.snapshot = snap;\n\n    std::string val;\n    auto s = db->Get(ro, utxo_cf, SerializeKey(op), &val);\n    db->ReleaseSnapshot(snap);\n\n    if (!s.ok()) return std::nullopt;\n    return DeserializeCoin(val);\n}"
        },
        {
          "number": 4,
          "name": "Message CF write (async, sync=false — allows batching)",
          "code": "void StoreMessage(const EncryptedMsg& msg) {\n    rocksdb::WriteOptions wo;\n    wo.sync = false;  // WAL written but not fsynced — up to ~15ms exposure on crash\n    db->Put(wo, msg_cf, SerializeKey(msg.id), SerializeMsg(msg));\n}"
        }
      ],
      "swe_skills": [
        "**`db_bench`**: RocksDB's built-in benchmark tool. Run it against your configuration\nbefore writing code, to understand your hardware's baseline.",
        "**Compaction monitoring**: `db->GetProperty(\"rocksdb.stats\", &stats)` — read it. Know\nwhat L0 file count, write amplification, and compaction pending bytes mean.",
        "**Column family isolation**: simulate a crash during compaction of one CF.\nVerify the other CFs are unaffected after WAL replay."
      ],
      "security_angle": [
        "**UTXO set bloat**: an attacker creates millions of tiny UTXOs (dust outputs) to fill\nyour disk. Set a minimum output value (dust limit). Reject outputs below it.",
        "**WAL tampering**: if the WAL file is corrupted by an attacker with local access,\nRocksDB will replay garbage. Use RocksDB's WAL CRC verification."
      ],
      "videos": [
        {
          "title": "Search: **\"RocksDB internals Facebook engineering\"**",
          "videoId": "Comp_Rocks"
        },
        {
          "title": "Search: **\"Log Structured Merge Tree explained\"**",
          "videoId": "18c3MTX0PK0"
        },
        {
          "title": "Search: **\"Designing Data-Intensive Applications Kleppmann talk\"**",
          "videoId": "18c3MTX0PK0"
        },
        {
          "title": "Search: **\"LevelDB and RocksDB architecture\"**",
          "videoId": "Comp_Rocks"
        }
      ],
      "project": "Plug your Phase 7 UTXO ledger into RocksDB. Create the CF topology. Run  \n100,000 transaction validates and commits. Simulate a crash (kill -9 during  \na commit). Restart. Verify the UTXO set integrity by comparing against an  \nin-memory reference copy maintained in parallel.\n\n---",
      "prerequisites": "",
      "integration_sequence": [],
      "benchmark_targets": []
    },
    {
      "id": 9,
      "title": "Phase 9: Security Engineering and Adversarial Hardening",
      "duration": "Weeks 49–53",
      "intro": "### Concepts to internalize (attack-first thinking)\n\n- **Eclipse attack**: attacker monopolizes your peer connections → you see only their view.  \n  Mitigation: hard cap per /24 subnet. Maintain hardcoded seed nodes. Vary outbound  \n  connections across different AS numbers.\n- **Sybil attack**: attacker creates fake identities → floods messaging layer.  \n  Mitigation: economic proof-of-work on node IDs, or staking requirement.\n- **Slowloris**: attacker sends partial frames at 1 byte/10s → holds your connection slot.  \n  Mitigation: io_uring TIMEOUT — kill any connection that doesn't complete a frame in 2s.\n- **Memory exhaustion (mempool flooding)**: attacker sends millions of tiny zero-fee txs.  \n  Mitigation: 300MB cap, evict by fee density, track origin IPs.\n- **CPU exhaustion (signature bombing)**: attacker sends transactions with expensive  \n  signature verifications (millions of them). Mitigation: rate-limit signature verifications  \n  per peer, check syntax before signatures (cheap before expensive).\n- **Transaction malleability**: attacker mutates a transaction's bytes (specifically the  \n  signature) to change its txid without invalidating it. Mitigation: use SegWit-style  \n  txid that excludes signature data.\n- **Replay attacks**: a transaction valid on network A is rebroadcast on network B.  \n  Mitigation: include chain ID in sighash.\n- **MEV (Maximal Extractable Value)**: validators see your unconfirmed transaction and  \n  insert their own transaction ahead of yours. Mitigation: commit-reveal schemes.",
      "concepts": [],
      "code_patterns": [
        {
          "number": 1,
          "name": "Rate limiter (token bucket) — per peer, per operation",
          "code": "class TokenBucket {\n    double tokens;\n    double max_tokens;\n    double refill_rate;  // tokens per second\n    std::chrono::steady_clock::time_point last_refill;\n\npublic:\n    TokenBucket(double max, double per_sec)\n        : tokens(max), max_tokens(max), refill_rate(per_sec)\n        , last_refill(std::chrono::steady_clock::now()) {}\n\n    bool Consume(double cost = 1.0) {\n        auto now = std::chrono::steady_clock::now();\n        double elapsed = std::chrono::duration<double>(now - last_refill).count();\n        tokens = std::min(max_tokens, tokens + elapsed * refill_rate);\n        last_refill = now;\n        if (tokens < cost) return false;  // Rate limited\n        tokens -= cost;\n        return true;\n    }\n};"
        },
        {
          "number": 2,
          "name": "Subnet connection counter — Eclipse prevention",
          "code": "class SubnetCounter {\n    std::unordered_map<uint32_t, int> counts;  // /24 → count\n    static constexpr int MAX_PER_SUBNET = 4;\n\n    static uint32_t SubnetOf(uint32_t ipv4) { return ipv4 & 0xFFFFFF00; }\npublic:\n    bool Allow(uint32_t ipv4) {\n        return counts[SubnetOf(ipv4)] < MAX_PER_SUBNET;\n    }\n    void Add(uint32_t ipv4) { ++counts[SubnetOf(ipv4)]; }\n    void Remove(uint32_t ipv4) { --counts[SubnetOf(ipv4)]; }\n};"
        },
        {
          "number": 3,
          "name": "libFuzzer target — the shape to memorize",
          "code": "extern \"C\" int LLVMFuzzerTestOneInput(const uint8_t* data, size_t size) {\n    if (size < 12) return 0;  // Too small for even a header\n    std::span<const uint8_t> raw{data, size};\n\n    // Run through the full parser pipeline — must never crash or leak\n    flatbuffers::Verifier v(data, size);\n    if (Aether::Schemas::VerifyMessageBuffer(v)) {\n        auto* msg = Aether::Schemas::GetMessage(data);\n        // Call all dispatch paths with the fuzzed input\n        DispatchMessage(msg);\n    }\n    return 0;\n}"
        }
      ],
      "swe_skills": [
        "**Threat modeling with STRIDE**: for every component, enumerate Spoofing, Tampering,\nRepudiation, Information Disclosure, Denial of Service, and Elevation of Privilege risks.",
        "**`AFL++` and `libFuzzer`**: fuzzing is not optional. Every parser must have a fuzzing\nharness. Run for at least 24 hours before declaring a parser safe.",
        "**Static analysis**: run Clang Static Analyzer (`scan-build`) and Coverity on every commit.\nZero false-negative tolerance on memory safety warnings.",
        "**`ASan` + `LSan` + `UBSan` + `TSan`**: know what each sanitizer catches and when to use each."
      ],
      "security_angle": [
        "Become the attacker. For each component you build:",
        "List every input it accepts from an untrusted peer.",
        "For each input: what happens if it is maximum size? Zero size? All zeros? Random bytes?",
        "Can an attacker trigger O(n²) behavior by crafting inputs? (quadratic complexity attacks)",
        "Can an attacker trigger an allocation of `SIZE_MAX` bytes?",
        "Can an attacker hold a lock indefinitely?"
      ],
      "videos": [
        {
          "title": "Search: **\"Threat modeling for developers\"** — Microsoft Security channel",
          "videoId": "Stack_Smash"
        },
        {
          "title": "Search: **\"Fuzzing with libFuzzer LLVM\"** — official LLVM talks",
          "videoId": "mS9514G8N3w"
        },
        {
          "title": "Search: **\"Eclipse attack Bitcoin P2P\"** — academic presentations",
          "videoId": "5H37wKOp7A8"
        },
        {
          "title": "Search: **\"CppCon 2018 Security vulnerabilities C++\"**",
          "videoId": "18c3MTX0PK0"
        },
        {
          "title": "Search: **\"What is a Sybil attack\"** — any distributed systems security talk",
          "videoId": "DDoS_Prev"
        },
        {
          "title": "Search: **\"AFL fuzzing tutorial 2023\"**",
          "videoId": "mS9514G8N3w"
        }
      ],
      "project": "Attack your own Phase 4 parser. Write 10 hand-crafted malformed inputs targeting:  \nmax-length overflow, zero-length payload, mismatched length field, invalid magic bytes,  \nand negative-encoded unsigned length (if parsed incorrectly). All must be rejected  \ngracefully. Then fuzz for 1 hour. Fix every crash. Re-fuzz.\n\n---",
      "prerequisites": "",
      "integration_sequence": [],
      "benchmark_targets": []
    },
    {
      "id": 10,
      "title": "Phase 10: FFI, Build Systems, and Integration",
      "duration": "Weeks 54–56",
      "intro": "### Concepts to internalize\n\n- **`extern \"C\"`**: disables C++ name mangling so the symbol is callable from C, Rust,  \n  Python, etc. Required for any public API of your node.\n- **Opaque pointers**: the external API exposes `typedef struct aether_node_t aether_node_t;`  \n  — callers see only a pointer, not the internal layout. Prevents ABI fragility.\n- **CMake `target_link_libraries`**: how to link a Rust static library into a C++ binary.  \n  You need both the `.a` file and Rust's runtime dependencies (`pthread`, `dl`, `m`).\n- **`Napi::AsyncWorker`**: runs expensive C++ work on a thread pool without blocking  \n  Node.js's V8 event loop. Calls `OnOK()` on the main thread when complete.\n- **Sanitizer compatibility with FFI**: ASAN with Rust code requires careful configuration.  \n  Use `ASAN_OPTIONS=detect_leaks=0` when running cross-language code.",
      "concepts": [],
      "code_patterns": [
        {
          "number": 1,
          "name": "The complete C FFI header (write this from memory)",
          "code": "extern \"C\" {\n    typedef struct aether_node_t aether_node_t;\n\n    aether_node_t* aether_node_init(const char* db_path, uint16_t port);\n    void           aether_node_start(aether_node_t* node);\n    void           aether_node_shutdown(aether_node_t* node);\n    void           aether_node_free(aether_node_t* node);\n\n    int32_t aether_inject_transaction(\n        aether_node_t* node, const uint8_t* raw_tx, uint32_t len);\n\n    typedef void (*message_cb_t)(const uint8_t* msg, uint32_t len, void* ctx);\n    void aether_register_message_callback(\n        aether_node_t* node, message_cb_t cb, void* ctx);\n}"
        },
        {
          "number": 2,
          "name": "Implementation (hides the C++ types)",
          "code": "aether_node_t* aether_node_init(const char* db_path, uint16_t port) {\n    try {\n        // AetherNode is our real C++ class\n        auto* node = new AetherNode(db_path, port);\n        return reinterpret_cast<aether_node_t*>(node);\n    } catch (...) {\n        return nullptr;  // Never propagate exceptions across FFI boundary\n    }\n}\nvoid aether_node_free(aether_node_t* node) {\n    delete reinterpret_cast<AetherNode*>(node);\n}\nint32_t aether_inject_transaction(aether_node_t* node,\n                                   const uint8_t* raw, uint32_t len) {\n    try {\n        auto* n = reinterpret_cast<AetherNode*>(node);\n        std::span<const uint8_t> tx_bytes{raw, len};\n        return n->InjectTransaction(tx_bytes) ? 0 : -1;\n    } catch (...) {\n        return -2;\n    }\n}"
        },
        {
          "number": 3,
          "name": "CMakeLists.txt for cross-language build",
          "code": "cmake_minimum_required(VERSION 3.25)\nproject(aether CXX)\nset(CMAKE_CXX_STANDARD 23)\n\nadd_executable(aether_node\n    src/main.cpp src/node.cpp src/consensus.cpp\n    src/crypto.cpp src/network.cpp src/storage.cpp)\n\n# RocksDB\nfind_package(RocksDB REQUIRED)\ntarget_link_libraries(aether_node PRIVATE RocksDB::rocksdb)\n\n# Boost.Asio (header-only standalone)\ntarget_include_directories(aether_node PRIVATE ${ASIO_INCLUDE_DIR})\n\n# libsodium\nfind_package(PkgConfig REQUIRED)\npkg_check_modules(SODIUM REQUIRED libsodium)\ntarget_link_libraries(aether_node PRIVATE ${SODIUM_LIBRARIES})\n\n# Rust FFI library (libsignal or your custom Rust crate)\nadd_custom_target(rust_crypto\n    COMMAND cargo build --release\n    WORKING_DIRECTORY ${CMAKE_SOURCE_DIR}/rust/crypto\n    BYPRODUCTS ${CMAKE_SOURCE_DIR}/rust/crypto/target/release/libcrypto_core.a)\nadd_dependencies(aether_node rust_crypto)\ntarget_link_libraries(aether_node PRIVATE\n    ${CMAKE_SOURCE_DIR}/rust/crypto/target/release/libcrypto_core.a\n    pthread dl m)"
        }
      ],
      "swe_skills": [],
      "security_angle": [],
      "videos": [],
      "project": "Wrap your Phase 7+8 UTXO node behind the `extern \"C\"` API. Write a Python test  \nscript using `ctypes` that calls `aether_node_init`, injects 100 transactions via  \n`aether_inject_transaction`, registers a callback, and verifies the callback fires.  \nRun under ASAN. Fix every memory error at the FFI boundary.\n\n---",
      "prerequisites": "",
      "integration_sequence": [],
      "benchmark_targets": []
    },
    {
      "id": 11,
      "title": "Phase 11: Integration and Cold Build",
      "duration": "Weeks 57–60",
      "intro": "This is the final exam. No notes. No tutorials open.",
      "concepts": [],
      "code_patterns": [],
      "swe_skills": [],
      "security_angle": [],
      "videos": [],
      "project": "",
      "prerequisites": "",
      "integration_sequence": [
        "Start with an empty directory.",
        "Build the event loop (Phase 2+3): epoll → Asio coroutines. Accept connections.",
        "Add Yamux framing (Phase 4). Read and write Yamux frames. Test with `nc`.",
        "Add FlatBuffers serialization. Add the verifier. Fuzz it.",
        "Add Kademlia routing table and lookup (Phase 5).",
        "Add GossipSub with two mesh instances (Phase 5).",
        "Add libsodium crypto primitives (Phase 6). X3DH + Double Ratchet.",
        "Add UTXO transaction model and validator (Phase 7).",
        "Add RocksDB backend with four CFs (Phase 8).",
        "Add mempool with multi-index and fee-density eviction.",
        "Add chain reorganization.",
        "Add peer scoring and automated banning.",
        "Add the `extern \"C\"` API (Phase 10).",
        "Write 50 integration tests covering every error path.",
        "Run the full fuzzing suite overnight. Fix every crash.",
        "Performance test: simulate 1,000 concurrent peers, 10,000 transactions per minute."
      ],
      "benchmark_targets": [
        {
          "Metric": "--------",
          "Target": "--------"
        },
        {
          "Metric": "Peak concurrent peers",
          "Target": "5,000+"
        },
        {
          "Metric": "Transaction validation throughput",
          "Target": "10,000 tx/sec"
        },
        {
          "Metric": "Message E2E latency (local network)",
          "Target": "< 50ms"
        },
        {
          "Metric": "Block commit time (1MB block)",
          "Target": "< 200ms"
        },
        {
          "Metric": "Mempool eviction under flood",
          "Target": "Zero OOM kills"
        },
        {
          "Metric": "LibFuzzer crash count after 24h",
          "Target": "Zero"
        }
      ]
    }
  ],
  "courses": [
    {
      "id": 1,
      "title": "C++20/23 Programming (The Cherno)",
      "why": "Core language foundations, compiling, pointers, RAII, and memory ownership.",
      "lectures": [
        {
          "title": "C++ in 2024 / How to Compile & Link",
          "videoId": "18c3MTX0PK0"
        },
        {
          "title": "Pointers & References in C++",
          "videoId": "W3aIdoZt8hM"
        },
        {
          "title": "RAII (Resource Acquisition Is Initialization)",
          "videoId": "mHchPJuK47k"
        },
        {
          "title": "Smart Pointers: unique_ptr, shared_ptr, weak_ptr",
          "videoId": "UOB7-B2MlnA"
        },
        {
          "title": "Move Semantics in C++",
          "videoId": "OWNeCQbGEzw"
        }
      ]
    },
    {
      "id": 2,
      "title": "Advanced C++ Concurrency (CppCon)",
      "why": "Threading, atomics, memory model, and C++20 Coroutine mechanics.",
      "lectures": [
        {
          "title": "CppCon: Back to Basics - Concurrency in C++",
          "videoId": "A7s1Jp4H0Lw"
        },
        {
          "title": "Atomics and the C++ Memory Model",
          "videoId": "ZQFzMfDaieg"
        },
        {
          "title": "C++20 Coroutines: Understanding the Basics",
          "videoId": "8sV2eR8DpxA"
        },
        {
          "title": "Lock-Free Data Structures & Algorithms",
          "videoId": "mS9514G8N3w"
        }
      ]
    },
    {
      "id": 3,
      "title": "Linux Systems Programming",
      "why": "Unix architecture, system calls, file descriptors, sockets, epoll, and I/O rings.",
      "lectures": [
        {
          "title": "System Calls, Kernels, & File Descriptors",
          "videoId": "HaeJkZOpw8g"
        },
        {
          "title": "Socket Programming: Building a TCP Client/Server",
          "videoId": "LtXEMwSG5-8"
        },
        {
          "title": "Linux Event Multiplexing: epoll Architecture",
          "videoId": "d1gVv06F5uA"
        },
        {
          "title": "High-Performance I/O: io_uring in Linux",
          "videoId": "Jd7xZtXk0rY"
        }
      ]
    },
    {
      "id": 4,
      "title": "MIT 6.824: Distributed Systems",
      "why": "Google GFS, replication, Paxos/Raft consensus, and Kademlia DHT.",
      "lectures": [
        {
          "title": "MIT 6.824 - Lecture 1: MapReduce",
          "videoId": "cQP8WApzIQQ"
        },
        {
          "title": "MIT 6.824 - Lecture 2: RPC and Threads",
          "videoId": "gA4yxWxpS8Y"
        },
        {
          "title": "MIT 6.824 - Lecture 3: GFS (Google File System)",
          "videoId": "Ep1t8tI7W0c"
        },
        {
          "title": "MIT 6.824 - Lecture 5: Raft Consensus",
          "videoId": "R2-91LyAe48"
        },
        {
          "title": "MIT 6.824 - Lecture 6: Kademlia DHT",
          "videoId": "w95qY3w8n5w"
        }
      ]
    },
    {
      "id": 5,
      "title": "Stanford Cryptography I",
      "why": "Symmetric encryption (AEAD), MACs, Diffie-Hellman, and the Signal Protocol.",
      "lectures": [
        {
          "title": "Stanford Crypto I - Lecture 1: Cryptography Introduction",
          "videoId": "2uR4m6N3yAw"
        },
        {
          "title": "Symmetric Encryption & Block Ciphers",
          "videoId": "T97y02KOp20"
        },
        {
          "title": "Message Authentication Codes (MACs) & HMAC",
          "videoId": "g98cAp2L0P0"
        },
        {
          "title": "Diffie-Hellman Key Exchange & Curve25519",
          "videoId": "Y8MvKOp9L00"
        },
        {
          "title": "Signal Protocol: Double Ratchet & X3DH Key Agreement",
          "videoId": "DR_SIGNAL"
        }
      ]
    },
    {
      "id": 6,
      "title": "MIT 15.S12: Blockchain and Money",
      "why": "UTXO transaction model, Proof of Work consensus, and chain reorgs.",
      "lectures": [
        {
          "title": "MIT 15.S12 - Lecture 1: Cryptographic Hashes",
          "videoId": "5H37wKOp7A8"
        },
        {
          "title": "MIT 15.S12 - Lecture 2: Bitcoin UTXO Model",
          "videoId": "L7mF2v8A0P0"
        },
        {
          "title": "MIT 15.S12 - Lecture 3: Consensus (Proof of Work)",
          "videoId": "Xm2f9OpA0L0"
        },
        {
          "title": "MIT 15.S12 - Lecture 4: Hard Forks & Reorganizations",
          "videoId": "Reorg_Block"
        }
      ]
    },
    {
      "id": 7,
      "title": "RocksDB and LSM-Tree Internals",
      "why": "Log-Structured Merge-Trees, SSTables, MemTable compaction, and WAL replay.",
      "lectures": [
        {
          "title": "LSM-Trees (Log-Structured Merge Trees) Explained",
          "videoId": "I6v3mK0L0_c"
        },
        {
          "title": "RocksDB Architecture: MemTable and Compaction Flow",
          "videoId": "Comp_Rocks"
        },
        {
          "title": "Write-Ahead Logs & LSM Recovery Mechanics",
          "videoId": "WAL_Rocks"
        }
      ]
    },
    {
      "id": 8,
      "title": "Systems Security & Network Exploits",
      "why": "Stack smashing, Slowloris, Sybil/Eclipse attacks, and rate limiters.",
      "lectures": [
        {
          "title": "Stack Smashing & Buffer Overflow Vulnerability",
          "videoId": "Stack_Smash"
        },
        {
          "title": "Sybil & Eclipse Attacks in P2P Networks",
          "videoId": "Eclipse_P2P"
        },
        {
          "title": "Rate Limiting, Token Buckets & DDoS Prevention",
          "videoId": "DDoS_Prev"
        }
      ]
    }
  ],
  "master_reference": [
    {
      "id": 1,
      "title": "RAII resource wrapper (generic)",
      "description": "",
      "code": "// --- From Phase 1: Modern C++20/23 Mastery: RAII file handle ---\nclass FileHandle {\n    FILE* f = nullptr;\npublic:\n    explicit FileHandle(const char* path) : f(std::fopen(path, \"rb\")) {\n        if (!f) throw std::system_error(errno, std::generic_category());\n    }\n    ~FileHandle() { if (f) std::fclose(f); }\n    FileHandle(const FileHandle&) = delete;\n    FileHandle& operator=(const FileHandle&) = delete;\n    FileHandle(FileHandle&& o) noexcept : f(o.f) { o.f = nullptr; }\n    FILE* get() const { return f; }\n};"
    },
    {
      "id": 2,
      "title": "enable_shared_from_this coroutine session with strand",
      "description": "",
      "code": "// --- From Phase 3: Asynchronous Abstraction with Boost.Asio: Full coroutine peer handler ---\n#include <asio.hpp>\n#include <asio/awaitable.hpp>\n#include <asio/use_awaitable.hpp>\n\nclass PeerSession : public std::enable_shared_from_this<PeerSession> {\n    asio::ip::tcp::socket socket_;\n    asio::strand<asio::io_context::executor_type> strand_;\n    std::deque<std::vector<uint8_t>> send_queue_;\n    bool write_in_progress_ = false;\n\npublic:\n    explicit PeerSession(asio::ip::tcp::socket s)\n        : socket_(std::move(s))\n        , strand_(asio::make_strand(socket_.get_executor())) {}\n\n    void Start() {\n        asio::co_spawn(strand_, ReadLoop(shared_from_this()), asio::detached);\n    }\n\n    void Send(std::vector<uint8_t> data) {\n        asio::post(strand_, [self = shared_from_this(), d = std::move(data)]() mutable {\n            self->send_queue_.push_back(std::move(d));\n            if (!self->write_in_progress_) self->DoWrite();\n        });\n    }\n\nprivate:\n    asio::awaitable<void> ReadLoop(std::shared_ptr<PeerSession> self) {\n        try {\n            for (;;) {\n                uint32_t len_net;\n                auto [ec, _] = co_await asio::async_read(\n                    socket_, asio::buffer(&len_net, 4),\n                    asio::as_tuple(asio::use_awaitable));\n                if (ec) co_return;\n\n                uint32_t len = ntohl(len_net);\n                if (len == 0 || len > 4 * 1024 * 1024) co_return;  // Reject bad frames\n\n                std::vector<uint8_t> payload(len);\n                auto [ec2, bytes] = co_await asio::async_read(\n                    socket_, asio::buffer(payload),\n                    asio::as_tuple(asio::use_awaitable));\n                if (ec2) co_return;\n\n                OnMessage(std::move(payload));\n            }\n        } catch (...) {\n            // Never let exceptions escape a coroutine\n        }\n    }\n\n    void DoWrite() {\n        if (send_queue_.empty()) { write_in_progress_ = false; return; }\n        write_in_progress_ = true;\n        asio::async_write(socket_, asio::buffer(send_queue_.front()),\n            asio::bind_executor(strand_,\n                [self = shared_from_this()](asio::error_code ec, size_t) {\n                    self->send_queue_.pop_front();\n                    if (!ec) self->DoWrite();\n                }));\n    }\n\n    void OnMessage(std::vector<uint8_t> msg);\n};"
    },
    {
      "id": 3,
      "title": "epoll reactor loop with EAGAIN/EINTR handling",
      "description": "",
      "code": "// --- From Phase 2: Linux Systems Programming: epoll reactor loop — the core shape to memorize ---\nvoid RunEpollLoop(int listener_fd) {\n    signal(SIGPIPE, SIG_IGN);  // Never forget this\n\n    int epoll_fd = epoll_create1(EPOLL_CLOEXEC);\n    epoll_event ev{.events = EPOLLIN, .data = {.fd = listener_fd}};\n    epoll_ctl(epoll_fd, EPOLL_CTL_ADD, listener_fd, &ev);\n\n    std::array<epoll_event, 64> events;\n    for (;;) {\n        int n = epoll_wait(epoll_fd, events.data(), events.size(), -1);\n        if (n < 0) {\n            if (errno == EINTR) continue;  // Signal interrupted — retry\n            break;\n        }\n        for (int i = 0; i < n; ++i) {\n            int fd = events[i].data.fd;\n            if (fd == listener_fd) {\n                // Accept loop — drain all pending connections\n                for (;;) {\n                    int client = accept4(listener_fd, nullptr, nullptr,\n                                        SOCK_NONBLOCK | SOCK_CLOEXEC);\n                    if (client < 0) {\n                        if (errno == EAGAIN || errno == EWOULDBLOCK) break;\n                        continue;\n                    }\n                    // Register client with epoll\n                    epoll_event cev{.events = EPOLLIN | EPOLLET, .data = {.fd = client}};\n                    epoll_ctl(epoll_fd, EPOLL_CTL_ADD, client, &cev);\n                }\n            } else {\n                // Handle read/write on client fd\n                HandleClient(epoll_fd, fd, events[i].events);\n            }\n        }\n    }\n}"
    },
    {
      "id": 4,
      "title": "io_uring accept + read submission and CQ harvest",
      "description": "",
      "code": "// --- From Phase 2: Linux Systems Programming: io_uring minimal setup ---\n#include <liburing.h>\nio_uring ring;\nio_uring_setup_params params{};\nparams.flags = IORING_SETUP_SQPOLL;  // Kernel polls SQ — no io_uring_enter() needed for submits\nio_uring_queue_init_params(256, &ring, &params);\n\n// Submit an accept operation\nio_uring_sqe* sqe = io_uring_get_sqe(&ring);\nio_uring_prep_accept(sqe, listener_fd, nullptr, nullptr, SOCK_CLOEXEC);\nsqe->user_data = UINT64_MAX;  // Tag to identify completions\nio_uring_submit(&ring);\n\n// Harvest completions\nio_uring_cqe* cqe;\nio_uring_wait_cqe(&ring, &cqe);\nint result = cqe->res;   // >= 0 = new socket fd, < 0 = -errno\nio_uring_cqe_seen(&ring, cqe);"
    },
    {
      "id": 5,
      "title": "PMR arena + lock-free chunk pool setup",
      "description": "",
      "code": "// --- From Phase 2: Linux Systems Programming: PMR arena allocator setup ---\n#include <memory_resource>\nconstexpr size_t ARENA_SIZE = 1ULL * 1024 * 1024 * 1024;  // 1GB\nvoid* arena_mem = mmap(nullptr, ARENA_SIZE,\n    PROT_READ | PROT_WRITE,\n    MAP_PRIVATE | MAP_ANONYMOUS | MAP_HUGETLB,  // Huge pages reduce TLB pressure\n    -1, 0);\nstd::pmr::monotonic_buffer_resource arena{arena_mem, ARENA_SIZE};\n// Now all allocations from this resource come from the pre-allocated arena\nstd::pmr::vector<uint8_t> buf{&arena};"
    },
    {
      "id": 6,
      "title": "Yamux header parse + demux",
      "description": "",
      "code": "// --- From Phase 4: Serialization and Network Protocol Design: Yamux header parse ---\nstruct YamuxHeader {\n    uint8_t  version;\n    uint8_t  type;\n    uint16_t flags;    // SYN=0x1, ACK=0x2, FIN=0x4, RST=0x8\n    uint32_t stream_id;\n    uint32_t length;\n};\n\nstd::optional<YamuxHeader> ParseYamuxHeader(std::span<const uint8_t> raw) {\n    if (raw.size() < 12) return std::nullopt;\n    YamuxHeader h;\n    h.version   = raw[0];\n    h.type      = raw[1];\n    h.flags     = (uint16_t(raw[2]) << 8) | raw[3];\n    h.stream_id = (uint32_t(raw[4]) << 24) | (uint32_t(raw[5]) << 16) |\n                  (uint32_t(raw[6]) << 8)  | raw[7];\n    h.length    = (uint32_t(raw[8]) << 24) | (uint32_t(raw[9]) << 16) |\n                  (uint32_t(raw[10]) << 8) | raw[11];\n    if (h.version != 0) return std::nullopt;\n    return h;\n}"
    },
    {
      "id": 7,
      "title": "FlatBuffers verifier pattern (verify before any field access)",
      "description": "",
      "code": "// --- From Phase 4: Serialization and Network Protocol Design: FlatBuffer verifier (mandatory before any deserialization) ---\nbool ProcessFrame(std::span<const uint8_t> raw) {\n    // Always verify before accessing any field\n    flatbuffers::Verifier verifier(raw.data(), raw.size());\n    if (!Aether::Schemas::VerifyMessageBuffer(verifier)) {\n        // This is not a parse error — this is an attack. Score the peer.\n        peer.Misbehave(100, \"flatbuffer verification failed\");\n        return false;\n    }\n    auto* msg = Aether::Schemas::GetMessage(raw.data());\n    // Now safe to access msg->stream_type(), msg->payload(), etc.\n    return Dispatch(msg);\n}"
    },
    {
      "id": 8,
      "title": "XOR Kademlia distance + bucket index computation",
      "description": "",
      "code": "// --- From Phase 5: Distributed Systems and P2P Networking: XOR distance and bucket index ---\nusing NodeId = std::array<uint8_t, 32>;\n\nNodeId XorDistance(const NodeId& a, const NodeId& b) {\n    NodeId d;\n    for (size_t i = 0; i < 32; ++i) d[i] = a[i] ^ b[i];\n    return d;\n}\n\n// Which k-bucket does this peer belong to?\n// = position of the most significant bit in the XOR distance\nint BucketIndex(const NodeId& local, const NodeId& peer) {\n    NodeId dist = XorDistance(local, peer);\n    for (int b = 0; b < 32; ++b) {\n        if (dist[b] == 0) continue;\n        return b * 8 + __builtin_clz(dist[b]) - (sizeof(unsigned) - 1) * 8;\n    }\n    return 255;  // Same ID as self — should not happen\n}"
    },
    {
      "id": 9,
      "title": "k-bucket insert with LRS ping-eviction",
      "description": "",
      "code": "// --- From Phase 5: Distributed Systems and P2P Networking: k-bucket with LRS eviction ---\nstruct KBucket {\n    static constexpr size_t K = 20;\n    std::deque<PeerInfo> peers;  // front = least-recently-seen\n\n    bool TryInsert(PeerInfo newcomer, auto ping_fn) {\n        // Already known? Move to back (most-recently-seen).\n        auto it = std::ranges::find_if(peers, [&](auto& p){ return p.id == newcomer.id; });\n        if (it != peers.end()) { peers.erase(it); peers.push_back(newcomer); return true; }\n        if (peers.size() < K)  { peers.push_back(newcomer); return true; }\n        // Full: ping LRS. If dead, replace. If alive, discard newcomer.\n        // ping_fn returns true if peer responds.\n        if (!ping_fn(peers.front())) { peers.pop_front(); peers.push_back(newcomer); return true; }\n        return false;  // LRS is alive; newcomer discarded (Kademlia spec)\n    }\n};"
    },
    {
      "id": 10,
      "title": "GossipSub seen-cache + peer score update",
      "description": "",
      "code": "// --- From Phase 5: Distributed Systems and P2P Networking: GossipSub seen-cache (lock-free using atomic operations) ---\nclass SeenCache {\n    static constexpr size_t CAPACITY = 10'000;\n    std::array<std::atomic<uint64_t>, CAPACITY> slots{};\npublic:\n    // Returns true if the ID is novel (not seen before)\n    bool InsertIfNovel(uint64_t msg_id) {\n        size_t idx = msg_id % CAPACITY;\n        uint64_t expected = 0;\n        // CAS: if slot is empty (0), store msg_id and return true (novel)\n        if (slots[idx].compare_exchange_strong(expected, msg_id,\n                std::memory_order_acq_rel)) return true;\n        return expected != msg_id;  // Collision: treat as novel but imprecise\n    }\n};\n\n// --- From Phase 5: Distributed Systems and P2P Networking: Peer scoring update ---\nstruct PeerScore {\n    double p1_time_connected;      // Seconds connected (capped)\n    double p2_first_delivery;      // Valid messages delivered first\n    double p3_mesh_delivery;       // Messages delivered within mesh\n    double p4_misbehavior;         // Invalid sigs, timeouts, protocol violations\n\n    static constexpr double W1 = 0.5, W2 = 2.0, W3 = 1.0, W4 = -10.0;\n\n    double Total() const {\n        return W1*p1_time_connected + W2*p2_first_delivery +\n               W3*p3_mesh_delivery + W4*p4_misbehavior;\n    }\n    bool ShouldDisconnect() const { return Total() < -100.0; }\n};"
    },
    {
      "id": 11,
      "title": "libsodium ChaCha20-Poly1305 encrypt/decrypt pair",
      "description": "",
      "code": "// --- From Phase 6: Applied Cryptography: AEAD encrypt/decrypt with ChaCha20-Poly1305 ---\nstd::vector<uint8_t> Encrypt(const std::array<uint8_t,32>& key,\n                              const std::array<uint8_t,12>& nonce,\n                              std::span<const uint8_t> plaintext,\n                              std::span<const uint8_t> ad = {}) {\n    std::vector<uint8_t> ct(plaintext.size() + crypto_aead_chacha20poly1305_ietf_ABYTES);\n    unsigned long long ct_len;\n    crypto_aead_chacha20poly1305_ietf_encrypt(\n        ct.data(), &ct_len,\n        plaintext.data(), plaintext.size(),\n        ad.data(), ad.size(),\n        nullptr,    // nsec — unused\n        nonce.data(), key.data());\n    ct.resize(ct_len);\n    return ct;\n}\n\nbool Decrypt(const std::array<uint8_t,32>& key,\n             const std::array<uint8_t,12>& nonce,\n             std::span<const uint8_t> ciphertext,\n             std::vector<uint8_t>& out,\n             std::span<const uint8_t> ad = {}) {\n    out.resize(ciphertext.size());\n    unsigned long long pt_len;\n    int rc = crypto_aead_chacha20poly1305_ietf_decrypt(\n        out.data(), &pt_len,\n        nullptr,\n        ciphertext.data(), ciphertext.size(),\n        ad.data(), ad.size(),\n        nonce.data(), key.data());\n    if (rc != 0) return false;\n    out.resize(pt_len);\n    return true;\n}"
    },
    {
      "id": 12,
      "title": "X3DH four-DH computation + HKDF derivation",
      "description": "",
      "code": "// --- From Phase 6: Applied Cryptography: X3DH initiation (Bob reaches offline Alice) ---\nstruct X3DHResult {\n    std::array<uint8_t,32> shared_key;\n    std::array<uint8_t,32> ephemeral_pub;\n    uint32_t opk_id;\n};\nX3DHResult InitiateX3DH(const X25519KeyPair& my_identity,\n                          const X3DHBundle& their_bundle) {\n    X25519KeyPair ek = X25519KeyPair::Generate();  // Fresh ephemeral key\n\n    // Four DH computations — XOR cancel if any key is reused\n    auto dh1 = DH(ek.priv,          their_bundle.spk);\n    auto dh2 = DH(my_identity.priv, their_bundle.ik);\n    auto dh3 = DH(ek.priv,          their_bundle.ik);\n    auto dh4 = DH(ek.priv,          their_bundle.opk);\n\n    // Concatenate: 128 bytes of DH output\n    std::vector<uint8_t> ikm;\n    ikm.insert(ikm.end(), dh1.begin(), dh1.end());\n    ikm.insert(ikm.end(), dh2.begin(), dh2.end());\n    ikm.insert(ikm.end(), dh3.begin(), dh3.end());\n    ikm.insert(ikm.end(), dh4.begin(), dh4.end());\n\n    // HKDF to derive shared secret\n    X3DHResult r;\n    crypto_kdf_derive_from_key(r.shared_key.data(), 32, 1, \"X3DH____\", ikm.data());\n    r.ephemeral_pub = ek.pub;\n    r.opk_id = their_bundle.opk_id;\n\n    // Erase ephemeral private key immediately\n    sodium_memzero(ek.priv.data(), ek.priv.size());\n    return r;\n}"
    },
    {
      "id": 13,
      "title": "Double Ratchet chain step (HMAC-SHA256 × 2 + sodium_memzero)",
      "description": "",
      "code": "// --- From Phase 6: Applied Cryptography: Double Ratchet symmetric chain step ---\nstruct ChainStep {\n    std::array<uint8_t,32> next_chain_key;\n    std::array<uint8_t,32> message_key;\n};\nChainStep RatchetChain(const std::array<uint8_t,32>& chain_key) {\n    ChainStep out;\n    // Message key: HMAC-SHA256(chain_key, 0x01)\n    crypto_auth_hmacsha256_state s;\n    crypto_auth_hmacsha256_init(&s, chain_key.data(), 32);\n    uint8_t tag = 0x01;\n    crypto_auth_hmacsha256_update(&s, &tag, 1);\n    crypto_auth_hmacsha256_final(&s, out.message_key.data());\n    // Next chain key: HMAC-SHA256(chain_key, 0x02)\n    crypto_auth_hmacsha256_init(&s, chain_key.data(), 32);\n    tag = 0x02;\n    crypto_auth_hmacsha256_update(&s, &tag, 1);\n    crypto_auth_hmacsha256_final(&s, out.next_chain_key.data());\n    // CRITICAL: erase the input chain key immediately\n    sodium_memzero(const_cast<uint8_t*>(chain_key.data()), 32);\n    return out;\n}"
    },
    {
      "id": 14,
      "title": "UTXO transaction validation pipeline (4 steps)",
      "description": "",
      "code": "// --- From Phase 7: UTXO Consensus and Blockchain Ledger: Transaction validation pipeline ---\nenum class ValidationResult { OK, STRUCTURAL_ERROR, DOUBLE_SPEND,\n                               INVALID_SIGNATURE, INFLATION };\n\nValidationResult ValidateTx(const Transaction& tx, const UTXOSet& utxos) {\n    // Step 1: Structural checks\n    if (tx.vin.empty() || tx.vout.empty()) return ValidationResult::STRUCTURAL_ERROR;\n    size_t tx_size = EstimateSize(tx);\n    if (tx_size > 100'000) return ValidationResult::STRUCTURAL_ERROR;  // 100KB limit\n    for (auto& out : tx.vout) {\n        if (out.amount == 0) return ValidationResult::STRUCTURAL_ERROR;\n        if (out.amount > MAX_SUPPLY)   return ValidationResult::STRUCTURAL_ERROR;\n    }\n\n    // Step 2: Double-spend check\n    uint64_t total_in = 0;\n    std::unordered_set<OutPoint> seen_inputs;\n    for (auto& in : tx.vin) {\n        OutPoint op{in.txid, in.vout};\n        if (!seen_inputs.insert(op).second) return ValidationResult::DOUBLE_SPEND;  // Same-tx double-spend\n        auto coin = utxos.GetCoin(op);\n        if (!coin) return ValidationResult::DOUBLE_SPEND;  // UTXO doesn't exist or already spent\n        total_in += coin->amount;\n    }\n\n    // Step 3: Signature validation\n    for (size_t i = 0; i < tx.vin.size(); ++i) {\n        auto coin = utxos.GetCoin({tx.vin[i].txid, tx.vin[i].vout});\n        auto sighash = ComputeSigHash(tx, i);  // Hash of the tx with this input's commitment\n        if (!VerifySignature(coin->pubkey_hash, sighash, tx.vin[i].sig))\n            return ValidationResult::INVALID_SIGNATURE;\n    }\n\n    // Step 4: Inflation check\n    uint64_t total_out = 0;\n    for (auto& out : tx.vout) total_out += out.amount;\n    if (total_out > total_in) return ValidationResult::INFLATION;\n\n    return ValidationResult::OK;\n}"
    },
    {
      "id": 15,
      "title": "RocksDB multi-CF WriteBatch atomic commit",
      "description": "```\n\n---",
      "code": "// --- From Phase 8: RocksDB and Persistent Storage: Atomic multi-CF write (consensus critical — sync=true) ---\nbool CommitBlock(const Block& block, const UTXODiff& diff) {\n    rocksdb::WriteBatch batch;\n    // Add new UTXOs\n    for (auto& [op, coin] : diff.created) {\n        batch.Put(utxo_cf, SerializeKey(op), SerializeCoin(coin));\n    }\n    // Remove spent UTXOs\n    for (auto& op : diff.spent) {\n        batch.Delete(utxo_cf, SerializeKey(op));\n    }\n    // Store block header in metadata\n    batch.Put(meta_cf, SerializeKey(block.hash), SerializeHeader(block.header));\n\n    rocksdb::WriteOptions wo;\n    wo.sync = true;  // fsync — guarantees durability before returning\n    auto s = db->Write(wo, &batch);\n    return s.ok();\n}"
    }
  ],
  "youtube_playlists": [
    {
      "category": "C++ Core",
      "searches": [
        "\"CppCon 2019 Back to Basics RAII\" — Kate Gregory",
        "\"CppCon Back to Basics Smart Pointers\"",
        "\"C++ Weekly Jason Turner moves\"",
        "\"CppCon 2022 C++20 Coroutines\""
      ]
    },
    {
      "category": "Systems",
      "searches": [
        "\"io_uring Lord of the io_rings\"",
        "\"Beej's Guide to Network Programming\"",
        "\"Linux epoll edge triggered explained\""
      ]
    },
    {
      "category": "Asio / Async",
      "searches": [
        "\"Christopher Kohlhoff Asio coroutines\"",
        "\"CppCon Networking TS Asio\""
      ]
    },
    {
      "category": "Distributed Systems",
      "searches": [
        "\"MIT 6.824 Distributed Systems Robert Morris\" (full course)",
        "\"Kademlia P2P DHT explained\"",
        "\"GossipSub libp2p Protocol Labs\""
      ]
    },
    {
      "category": "Cryptography",
      "searches": [
        "\"Dan Boneh Cryptography I Stanford\" (full course)",
        "\"Double Ratchet Signal Protocol\"",
        "\"X3DH Extended Triple Diffie-Hellman\"",
        "\"ChaCha20 Poly1305 AEAD\""
      ]
    },
    {
      "category": "Blockchain / UTXO",
      "searches": [
        "\"Andreas Antonopoulos UTXO model\"",
        "\"MIT 15.S12 Bitcoin Blockchain\"",
        "\"Bitcoin chain reorganization explained\""
      ]
    },
    {
      "category": "Storage",
      "searches": [
        "\"RocksDB internals Facebook\"",
        "\"Log Structured Merge Tree explained\"",
        "\"Designing Data-Intensive Applications Kleppmann\""
      ]
    },
    {
      "category": "Security",
      "searches": [
        "\"Threat modeling STRIDE Microsoft\"",
        "\"AFL fuzzing tutorial libFuzzer\"",
        "\"CppCon 2018 security vulnerabilities C++\"",
        "\"Eclipse attack Bitcoin P2P network\""
      ]
    }
  ],
  "how_to_use": {
    "text": "Every section has four columns of learning:",
    "table": [
      {
        "Column": "**Concepts**",
        "What it means": "The mental model to internalize"
      },
      {
        "Column": "**Code to memorize**",
        "What it means": "Patterns you must be able to write from memory"
      },
      {
        "Column": "**SWE skills**",
        "What it means": "Software engineering practices, not just syntax"
      },
      {
        "Column": "**Security angle**",
        "What it means": "How an attacker thinks about this component"
      }
    ]
  },
  "master_reference_intro": "These are the 15 code structures you must write from memory without reference:\n\n```"
};
