# Project AETHER — Complete Self-Study Curriculum

> **Goal:** By the end of this curriculum you can build a production-grade, decentralized  
> C++20/23 messaging engine with a native UTXO cryptocurrency from scratch, alone,  
> without referencing any external architecture document.

**Estimated time:** 10–14 months at 3–4 hours/day  
**Prerequisites:** You can write a C++ `main()`, compile it, and understand pointers.  
**Benchmark:** Each phase ends with a mini-project. Do not move forward until you can  
build that project cold — no copy-paste, no tutorial open.

---

## How to use this document

Every section has four columns of learning:

| Column | What it means |
|--------|--------------|
| **Concepts** | The mental model to internalize |
| **Code to memorize** | Patterns you must be able to write from memory |
| **SWE skills** | Software engineering practices, not just syntax |
| **Security angle** | How an attacker thinks about this component |

YouTube resources are listed per phase. Search the exact title on YouTube.  
When a channel is named, browse their full playlist — all videos there apply.

---

## Phase 00 — Absolute Beginner Foundations (Weeks -4 to 0)

This phase is for absolute coding beginners. If you cannot write a basic loop or don't know what a variable is, start here. If you can already write basic programs, skip directly to Phase 0.

### Concepts to internalize

- **How Computers Run Code**: From source code text (`.cpp`) to machine code (binary compilation).
- **Variables & Data Types**: Storing integers (`int`), decimals (`float`, `double`), characters (`char`), and truth values (`bool`).
- **Control Flow Branches**: Making decisions using conditional blocks (`if`, `else if`, `else`).
- **Control Flow Loops**: Running tasks repeatedly using `while` and `for` loops.
- **Functions & Scope**: Structuring reusable blocks of logic, passing parameters, and understanding variable lifecycle.
- **Pointers & Memory Addresses**: Visualizing RAM as numbered slots. What the reference (`&`) and dereference (`*`) operators do.
- **Console I/O & Collections**: Reading user text (`std::cin`), printing outputs (`std::cout`), and storing lists of elements (`std::vector`).

### Code patterns to memorize

```cpp
// Pattern 1: Hello World structure
#include <iostream>

int main() {
    std::cout << "Aether Core Initialized!" << std::endl;
    return 0;
}

// Pattern 2: Basic loop and conditional
#include <iostream>

void PrintEvenNumbers(int max) {
    for (int i = 1; i <= max; ++i) {
        if (i % 2 == 0) {
            std::cout << i << " is even" << std::endl;
        }
    }
}

// Pattern 3: Pointers and addresses
#include <iostream>

void ModifyValue(int* ptr) {
    if (ptr) {
        *ptr = 42; // Change value at address
    }
}

int main() {
    int val = 10;
    std::cout << "Before: " << val << " at address " << &val << std::endl;
    ModifyValue(&val);
    std::cout << "After: " << val << std::endl;
    return 0;
}

// Pattern 4: Vectors and dynamic arrays
#include <iostream>
#include <vector>

int main() {
    std::vector<int> numbers;
    numbers.push_back(5);
    numbers.push_back(15);
    
    for (size_t i = 0; i < numbers.size(); ++i) {
        std::cout << "Element " << i << ": " << numbers[i] << std::endl;
    }
    return 0;
}
```

### SWE skills to develop

- **Compiler setup**: Install Visual Studio Code and compile C++ using `g++` or `clang++` in the terminal.
- **Reading error logs**: Learn to read compiler errors (like missing semicolons or undeclared identifiers). Do not fear the compiler console.
- **Basic Print Debugging**: Using `std::cout` statements to inspect variable values and track program execution step-by-step.

### Security angle

- **Zero-Check & Input Validation**: Never trust user input. Dividing a number by an integer from `std::cin` without verifying it is non-zero will trigger a crash (division by zero / denial of service).
- **Buffer boundaries in basic arrays**: C-style fixed arrays (`int arr[5]`) do not check bounds. Writing to `arr[5]` (6th element) causes memory corruption. Use `std::vector` or `std::array` instead.

### YouTube videos to watch

- Search: **"C++ Tutorial for Beginners Caleb Curry"**
- Search: **"C++ Programming for Beginners freeCodeCamp"**
- Search: **"C++ Programming Course The Cherno"** (watch episodes 1 to 10)

### Phase 00 mini-project

Build a text-based contact registry. The program runs in a loop in the terminal. It allows the user to: 1. Add a contact (first name, phone number) to a list stored in a `std::vector<Contact>`. 2. List all contacts. 3. Search for a contact by name and print their phone number. Ensure it handles invalid menu options gracefully. Run under your compiler.

---

## Phase 0 — Baseline Audit (Week 1)

Before studying anything, build these three programs from scratch.  
If you cannot, start from Phase 0 prerequisites first.

```
Program 1: A TCP echo server. Accepts a client, reads bytes, sends them back, closes.
Program 2: A SHA-256 hasher. Takes a file path, prints the hex digest.
Program 3: A binary file parser. Reads a custom binary format you define with a magic
           header, a 4-byte length, and a payload. Rejects malformed input.
```

If Program 1 takes more than 3 hours, study the prerequisite list below first.

### Phase 0 Prerequisites (if needed)

**Books to read cover-to-cover:**
- *The C Programming Language* — Kernighan & Ritchie (read it even though you want C++)
- *A Tour of C++* — Bjarne Stroustrup (3rd edition, covers C++20)

**Concepts to confirm you understand before Phase 1:**
- Stack vs heap allocation, `new` vs `malloc`, what a destructor does
- What a pointer is. What a dangling pointer is. What a double-free is.
- The compile/link pipeline: `.cpp` → object file → binary
- What `#include` actually does (copy-paste of text)
- Endianness: big-endian vs little-endian on the wire

---

## Phase 1 — Modern C++20/23 Mastery (Weeks 2–7)

This is the single most important phase. Every bug in AETHER will trace back to  
something you missed here. Do not rush.

### Concepts to internalize

- **RAII** (Resource Acquisition Is Initialization): every resource lives inside an  
  object whose destructor releases it. No naked `new`. No naked `close()`.
- **Ownership semantics**: `unique_ptr` = sole owner, `shared_ptr` = shared owner,  
  `weak_ptr` = non-owning observer. Know when each is appropriate.
- **Move semantics**: `std::move` does not move — it casts to an rvalue reference.  
  The actual move happens in the move constructor/assignment.
- **`std::span`**: a non-owning view over contiguous memory. This is your zero-copy primitive.
- **Template metaprogramming basics**: `if constexpr`, `requires`, concepts.
- **`std::optional`, `std::variant`, `std::expected`** (C++23): replacing error codes cleanly.
- **Structured bindings**: `auto [a, b] = pair;`
- **Ranges and views** (C++20): lazy evaluation over sequences.
- **`constexpr` and `consteval`**: compile-time computation.
- **Coroutines** (C++20): `co_await`, `co_yield`, `co_return` — the suspension model.  
  Understand what the compiler generates: promise type, coroutine handle, resumption.

### Code patterns to memorize (write from blank, no reference)

```cpp
// Pattern 1: RAII file handle
class FileHandle {
    FILE* f = nullptr;
public:
    explicit FileHandle(const char* path) : f(std::fopen(path, "rb")) {
        if (!f) throw std::system_error(errno, std::generic_category());
    }
    ~FileHandle() { if (f) std::fclose(f); }
    FileHandle(const FileHandle&) = delete;
    FileHandle& operator=(const FileHandle&) = delete;
    FileHandle(FileHandle&& o) noexcept : f(o.f) { o.f = nullptr; }
    FILE* get() const { return f; }
};

// Pattern 2: enable_shared_from_this (mandatory for async session objects)
class Session : public std::enable_shared_from_this<Session> {
public:
    void Start() {
        // Capture shared_from_this() — not 'this' — so the object lives
        // through the entire async chain even if the caller drops their ref
        auto self = shared_from_this();
        DoRead(self);
    }
private:
    void DoRead(std::shared_ptr<Session> self);
};

// Pattern 3: std::span for zero-copy passing
bool ParseHeader(std::span<const uint8_t> raw) {
    if (raw.size() < 12) return false;
    uint32_t len;
    std::memcpy(&len, raw.data() + 4, 4);
    len = ntohl(len);                     // Always convert from network byte order
    return len <= raw.size() - 8;
}

// Pattern 4: std::optional as a safe return from a parser
std::optional<uint32_t> ReadU32BE(std::span<const uint8_t>& data) {
    if (data.size() < 4) return std::nullopt;
    uint32_t val;
    std::memcpy(&val, data.data(), 4);
    data = data.subspan(4);
    return ntohl(val);
}

// Pattern 5: Coroutine skeleton (memorize the shape)
#include <coroutine>
struct Task {
    struct promise_type {
        Task get_return_object() { return {}; }
        std::suspend_never initial_suspend() { return {}; }
        std::suspend_never final_suspend() noexcept { return {}; }
        void return_void() {}
        void unhandled_exception() { std::terminate(); }
    };
};
```

### SWE skills to develop

- **Compiler warnings as errors**: always compile with `-Wall -Wextra -Werror -Wpedantic`
- **Clang-Tidy**: run it on every file. Fix every warning.
- **Address Sanitizer (ASAN)**: compile with `-fsanitize=address` during development.  
  It catches use-after-free and buffer overflows at runtime.
- **Undefined Behavior Sanitizer (UBSAN)**: `-fsanitize=undefined`. Catches integer  
  overflow, misaligned access, null deref.
- **`cmake` and `cmake --preset`**: learn to structure a real CMakeLists.txt.
- **`git bisect`**: binary search through commits to find where a bug appeared.
- **`valgrind --leak-check=full`**: find memory leaks your ASAN misses.

### Security angle

- Understand what a **buffer overflow** is at the machine-code level. Study the classic  
  stack smash: overwrite the return address, redirect execution.
- Understand why **undefined behavior is a security vulnerability**: compilers optimize  
  away safety checks if UB is assumed never to happen.
- Study **integer overflow** in security contexts: `if (len + 4 > buf.size())` is safe  
  only if `len + 4` cannot wrap around to zero on overflow.

### YouTube videos to watch

- Search: **"CppCon 2019 Back to Basics RAII"** — Kate Gregory
- Search: **"CppCon 2021 Back to Basics Smart Pointers"**
- Search: **"CppCon 2022 C++20 Coroutines"** — Andreas Fertig
- Search: **"C++ Weekly" channel** (Jason Turner) — watch episodes on move semantics,  
  `std::span`, `constexpr`, and structured bindings
- Search: **"What is undefined behavior C++"** — any talk from CppCon

### Phase 1 mini-project

Build a binary protocol parser. Define your own wire format: `[4-byte magic][4-byte  
length][payload]`. Write a parser that rejects malformed input (wrong magic, length  
exceeding buffer, empty payload) and returns `std::expected<ParsedMsg, ParseError>`  
(no exceptions). Test it with hand-crafted malformed inputs. Run under ASAN.

---

## Phase 2 — Linux Systems Programming (Weeks 8–13)

You are writing a network node. The OS is your hardware. You must understand every  
system call your code makes.

### Concepts to internalize

- **File descriptors**: everything is a file — sockets, pipes, timers, even `io_uring` rings.
- **The socket lifecycle**: `socket()` → `bind()` → `listen()` → `accept()` → `read/write` → `close()`
- **`O_NONBLOCK`**: makes `read()`/`write()` return immediately with `EAGAIN` instead of  
  blocking. Your reactor depends on this.
- **`epoll`**: the Linux event notification system. `epoll_create1()` → `epoll_ctl()` → `epoll_wait()`.
  - `EPOLLIN`: data available to read
  - `EPOLLOUT`: socket ready to write (buffer not full)
  - `EPOLLET`: edge-triggered — fires once per state transition (read vs level-triggered which fires repeatedly)
  - `EPOLLHUP` / `EPOLLERR`: connection closed or error
- **`io_uring`**: a newer Linux interface where you submit I/O operations to a ring buffer  
  in shared memory, and the kernel completes them without entering/exiting kernel mode on  
  every call. Dramatically reduces syscall overhead for high-connection servers.
  - `io_uring_setup()`: creates the ring, returns a file descriptor
  - `io_uring_register()`: registers buffers/files with the kernel for zero-copy
  - `io_uring_enter()`: submits SQ entries and/or waits for CQ entries
- **`mmap()`**: map a file or anonymous memory into your address space. Used for the 1GB arena.
- **`SIGPIPE`**: the signal sent when you write to a closed socket. You must ignore it  
  (`SIG_IGN`) or your process terminates silently.
- **Endianness conversion**: `htonl()`, `ntohl()`, `htons()`, `ntohs()`. Know when to use each.  
  Network byte order is big-endian. x86 is little-endian.
- **`sendmsg()` / `recvmsg()`**: scatter-gather I/O. Read/write multiple non-contiguous  
  buffers in one syscall (zero-copy-friendly).
- **`TCP_NODELAY`**: disables Nagle's algorithm. Required for low-latency P2P nodes.

### Code patterns to memorize

```cpp
// Pattern 1: Create a non-blocking TCP listener
int CreateListener(uint16_t port) {
    int fd = socket(AF_INET6, SOCK_STREAM | SOCK_NONBLOCK | SOCK_CLOEXEC, 0);
    if (fd < 0) throw std::system_error(errno, std::generic_category(), "socket");

    int opt = 1;
    setsockopt(fd, SOL_SOCKET, SO_REUSEADDR, &opt, sizeof(opt));
    setsockopt(fd, SOL_SOCKET, SO_REUSEPORT, &opt, sizeof(opt));

    sockaddr_in6 addr{};
    addr.sin6_family = AF_INET6;
    addr.sin6_port = htons(port);
    addr.sin6_addr = in6addr_any;
    bind(fd, (sockaddr*)&addr, sizeof(addr));
    listen(fd, SOMAXCONN);
    return fd;
}

// Pattern 2: epoll reactor loop — the core shape to memorize
void RunEpollLoop(int listener_fd) {
    signal(SIGPIPE, SIG_IGN);  // Never forget this

    int epoll_fd = epoll_create1(EPOLL_CLOEXEC);
    epoll_event ev{.events = EPOLLIN, .data = {.fd = listener_fd}};
    epoll_ctl(epoll_fd, EPOLL_CTL_ADD, listener_fd, &ev);

    std::array<epoll_event, 64> events;
    for (;;) {
        int n = epoll_wait(epoll_fd, events.data(), events.size(), -1);
        if (n < 0) {
            if (errno == EINTR) continue;  // Signal interrupted — retry
            break;
        }
        for (int i = 0; i < n; ++i) {
            int fd = events[i].data.fd;
            if (fd == listener_fd) {
                // Accept loop — drain all pending connections
                for (;;) {
                    int client = accept4(listener_fd, nullptr, nullptr,
                                        SOCK_NONBLOCK | SOCK_CLOEXEC);
                    if (client < 0) {
                        if (errno == EAGAIN || errno == EWOULDBLOCK) break;
                        continue;
                    }
                    // Register client with epoll
                    epoll_event cev{.events = EPOLLIN | EPOLLET, .data = {.fd = client}};
                    epoll_ctl(epoll_fd, EPOLL_CTL_ADD, client, &cev);
                }
            } else {
                // Handle read/write on client fd
                HandleClient(epoll_fd, fd, events[i].events);
            }
        }
    }
}

// Pattern 3: io_uring minimal setup
#include <liburing.h>
io_uring ring;
io_uring_setup_params params{};
params.flags = IORING_SETUP_SQPOLL;  // Kernel polls SQ — no io_uring_enter() needed for submits
io_uring_queue_init_params(256, &ring, &params);

// Submit an accept operation
io_uring_sqe* sqe = io_uring_get_sqe(&ring);
io_uring_prep_accept(sqe, listener_fd, nullptr, nullptr, SOCK_CLOEXEC);
sqe->user_data = UINT64_MAX;  // Tag to identify completions
io_uring_submit(&ring);

// Harvest completions
io_uring_cqe* cqe;
io_uring_wait_cqe(&ring, &cqe);
int result = cqe->res;   // >= 0 = new socket fd, < 0 = -errno
io_uring_cqe_seen(&ring, cqe);

// Pattern 4: PMR arena allocator setup
#include <memory_resource>
constexpr size_t ARENA_SIZE = 1ULL * 1024 * 1024 * 1024;  // 1GB
void* arena_mem = mmap(nullptr, ARENA_SIZE,
    PROT_READ | PROT_WRITE,
    MAP_PRIVATE | MAP_ANONYMOUS | MAP_HUGETLB,  // Huge pages reduce TLB pressure
    -1, 0);
std::pmr::monotonic_buffer_resource arena{arena_mem, ARENA_SIZE};
// Now all allocations from this resource come from the pre-allocated arena
std::pmr::vector<uint8_t> buf{&arena};
```

### SWE skills to develop

- **`strace`**: trace every system call a process makes. `strace -e trace=network ./your_node`
- **`perf stat`**: hardware performance counters. Learn to read IPC, cache misses, context switches.
- **`ss -tlnp`**: list listening sockets. Know this cold.
- **`netstat -an | grep TIME_WAIT`**: diagnose TCP connection exhaustion.
- Writing **unit tests for syscall wrappers** using mock fds (use `socketpair()`).

### Security angle

- **File descriptor leaks**: if you `fork()` or `exec()` without `SOCK_CLOEXEC`, child  
  processes inherit open sockets. Always use `SOCK_CLOEXEC` and `O_CLOEXEC`.
- **Slowloris**: a client that sends 1 byte every 9 seconds, holding your connection slot.  
  Your io_uring timeout (`IORING_OP_TIMEOUT`) kills this.
- **SYN flood**: attacker sends millions of SYN packets, filling your accept backlog.  
  `net.ipv4.tcp_syncookies = 1` in sysctl mitigates this at the kernel level.

### YouTube videos to watch

- Search: **"io_uring Lord of the io_rings" CppCon** — Jens Axboe or related
- Search: **"Linux epoll explained"** — any systems programming channel
- Search: **"High Performance Networking in C Linux"**
- Search: **"Beej's Guide to Network Programming"** — read the free book, also search his name on YouTube

### Phase 2 mini-project

Build a bare-metal TCP chat server. No Boost.Asio. Just `epoll`. Accepts 100+  
simultaneous clients. Broadcasts every received line to all other clients.  
Handle `EAGAIN`, `EINTR`, and `EPOLLHUP` correctly. Run under ASAN + UBSAN.

---

## Phase 3 — Asynchronous Abstraction with Boost.Asio (Weeks 14–18)

Now you wrap Phase 2 in a production-grade abstraction.

### Concepts to internalize

- **`asio::io_context`**: the event loop. `io_context::run()` processes handlers until empty.  
  With multiple threads calling `run()`, you get a thread pool.
- **`asio::ip::tcp::acceptor`**: wraps a listening socket.
- **`asio::ip::tcp::socket`**: wraps a connected socket.
- **`asio::awaitable<T>`**: the return type of a coroutine that yields to the event loop.
- **`co_await asio::async_read(..., asio::use_awaitable)`**: suspends the coroutine,  
  returns the thread to the io_context, resumes when data is ready.
- **`asio::strand<Executor>`**: a serialized executor. Handlers posted to a strand  
  never execute concurrently, even with multiple threads.  
  This replaces `std::mutex` for objects owned by a single async chain.
- **`asio::co_spawn(executor, coroutine, asio::detached)`**: launch a coroutine.
- **`asio::as_tuple(asio::use_awaitable)`**: makes async ops return `(error_code, result)`  
  instead of throwing. Use this on every network operation.

### Code patterns to memorize

```cpp
// Pattern 1: Full coroutine peer handler
#include <asio.hpp>
#include <asio/awaitable.hpp>
#include <asio/use_awaitable.hpp>

class PeerSession : public std::enable_shared_from_this<PeerSession> {
    asio::ip::tcp::socket socket_;
    asio::strand<asio::io_context::executor_type> strand_;
    std::deque<std::vector<uint8_t>> send_queue_;
    bool write_in_progress_ = false;

public:
    explicit PeerSession(asio::ip::tcp::socket s)
        : socket_(std::move(s))
        , strand_(asio::make_strand(socket_.get_executor())) {}

    void Start() {
        asio::co_spawn(strand_, ReadLoop(shared_from_this()), asio::detached);
    }

    void Send(std::vector<uint8_t> data) {
        asio::post(strand_, [self = shared_from_this(), d = std::move(data)]() mutable {
            self->send_queue_.push_back(std::move(d));
            if (!self->write_in_progress_) self->DoWrite();
        });
    }

private:
    asio::awaitable<void> ReadLoop(std::shared_ptr<PeerSession> self) {
        try {
            for (;;) {
                uint32_t len_net;
                auto [ec, _] = co_await asio::async_read(
                    socket_, asio::buffer(&len_net, 4),
                    asio::as_tuple(asio::use_awaitable));
                if (ec) co_return;

                uint32_t len = ntohl(len_net);
                if (len == 0 || len > 4 * 1024 * 1024) co_return;  // Reject bad frames

                std::vector<uint8_t> payload(len);
                auto [ec2, bytes] = co_await asio::async_read(
                    socket_, asio::buffer(payload),
                    asio::as_tuple(asio::use_awaitable));
                if (ec2) co_return;

                OnMessage(std::move(payload));
            }
        } catch (...) {
            // Never let exceptions escape a coroutine
        }
    }

    void DoWrite() {
        if (send_queue_.empty()) { write_in_progress_ = false; return; }
        write_in_progress_ = true;
        asio::async_write(socket_, asio::buffer(send_queue_.front()),
            asio::bind_executor(strand_,
                [self = shared_from_this()](asio::error_code ec, size_t) {
                    self->send_queue_.pop_front();
                    if (!ec) self->DoWrite();
                }));
    }

    void OnMessage(std::vector<uint8_t> msg);
};

// Pattern 2: Acceptor loop
asio::awaitable<void> AcceptLoop(asio::ip::tcp::acceptor& acc) {
    for (;;) {
        auto [ec, socket] = co_await acc.async_accept(
            asio::as_tuple(asio::use_awaitable));
        if (ec) break;
        auto session = std::make_shared<PeerSession>(std::move(socket));
        session->Start();
    }
}

// Pattern 3: io_context thread pool
asio::io_context ioc{std::thread::hardware_concurrency()};
auto work = asio::make_work_guard(ioc);  // Prevent io_context from exiting when idle
std::vector<std::thread> pool;
for (int i = 0; i < std::thread::hardware_concurrency(); ++i)
    pool.emplace_back([&]{ ioc.run(); });
```

### SWE skills to develop

- Understanding **handler memory allocation** in Asio: every async operation allocates  
  a handler. Use `asio::recycling_allocator` for the hot path.
- **Cancellation**: `asio::cancellation_signal` + `asio::bind_cancellation_slot()`  
  for clean shutdown of long-running coroutines.
- Writing **integration tests** that simulate network delays using `asio::steady_timer`.

### Security angle

- **Unlimited connection acceptance**: your `AcceptLoop` must track active connection  
  count and reject with `close()` when you exceed a limit (e.g., 10,000 peers).
- **Read timeout**: wrap every `async_read` with `asio::steady_timer`. If the timer  
  fires before the read completes, cancel the socket.

### YouTube videos to watch

- Search: **"Asio C++ Networking and Coroutines CppCon"**
- Search: **"C++20 Coroutines Asio Tutorial"** — Asio author Christopher Kohlhoff has talks
- Search: **"CppCon Networking TS coroutines"**

### Phase 3 mini-project

Rebuild Phase 2's chat server using Asio coroutines. Add: a 5-second read timeout  
that disconnects idle clients, a per-client send queue with a strand, and a 500-client  
connection limit. Run under ThreadSanitizer (`-fsanitize=thread`).

---

## Phase 4 — Serialization and Network Protocol Design (Weeks 19–22)

### Concepts to internalize

- **FlatBuffers**: Google's zero-copy serialization. The schema compiles to C++ code.  
  Accessing a field on a FlatBuffer object is a pointer arithmetic operation — no parsing.
- **`flatbuffers::Verifier`**: before you trust a FlatBuffer's offsets, you MUST call  
  `Verifier.VerifyBuffer<YourTable>()`. An unverified FlatBuffer is a remote code  
  execution vulnerability if any offset points outside the buffer.
- **Yamux framing**: the 12-byte header sits at the front of every logical stream frame.  
  You parse the header first, then read exactly `length` bytes for the payload.
- **Length-prefixed framing**: the universal pattern for message-oriented protocols over TCP:  
  `[4-byte big-endian length][payload of exactly that many bytes]`.
- **Canonical encoding**: for cryptographically signed data, every field must have  
  exactly one valid wire encoding. No optional whitespace, no reordering. If two  
  serializations of the same logical message differ by one byte, their hashes differ.

### Code patterns to memorize

```cpp
// Pattern 1: FlatBuffer verifier (mandatory before any deserialization)
bool ProcessFrame(std::span<const uint8_t> raw) {
    // Always verify before accessing any field
    flatbuffers::Verifier verifier(raw.data(), raw.size());
    if (!Aether::Schemas::VerifyMessageBuffer(verifier)) {
        // This is not a parse error — this is an attack. Score the peer.
        peer.Misbehave(100, "flatbuffer verification failed");
        return false;
    }
    auto* msg = Aether::Schemas::GetMessage(raw.data());
    // Now safe to access msg->stream_type(), msg->payload(), etc.
    return Dispatch(msg);
}

// Pattern 2: Yamux header parse
struct YamuxHeader {
    uint8_t  version;
    uint8_t  type;
    uint16_t flags;    // SYN=0x1, ACK=0x2, FIN=0x4, RST=0x8
    uint32_t stream_id;
    uint32_t length;
};

std::optional<YamuxHeader> ParseYamuxHeader(std::span<const uint8_t> raw) {
    if (raw.size() < 12) return std::nullopt;
    YamuxHeader h;
    h.version   = raw[0];
    h.type      = raw[1];
    h.flags     = (uint16_t(raw[2]) << 8) | raw[3];
    h.stream_id = (uint32_t(raw[4]) << 24) | (uint32_t(raw[5]) << 16) |
                  (uint32_t(raw[6]) << 8)  | raw[7];
    h.length    = (uint32_t(raw[8]) << 24) | (uint32_t(raw[9]) << 16) |
                  (uint32_t(raw[10]) << 8) | raw[11];
    if (h.version != 0) return std::nullopt;
    return h;
}

// Pattern 3: canonical serialization (for signing)
// Use a fixed-layout struct with explicit endian conversion, not FlatBuffers
struct [[gnu::packed]] WireTransaction {
    uint32_t version_be;    // big-endian
    uint32_t input_count_be;
    uint32_t output_count_be;
    uint32_t locktime_be;
};
// Serialize: write fields in fixed order, fixed size, no padding
std::vector<uint8_t> Serialize(const Transaction& tx) {
    std::vector<uint8_t> buf;
    auto push_u32 = [&](uint32_t v) {
        v = htonl(v);
        auto* p = reinterpret_cast<uint8_t*>(&v);
        buf.insert(buf.end(), p, p + 4);
    };
    push_u32(tx.version);
    push_u32(tx.vin.size());
    for (auto& in : tx.vin) {
        buf.insert(buf.end(), in.txid.begin(), in.txid.end());  // 32 bytes
        push_u32(in.vout);
        push_u32(in.sig.size());
        buf.insert(buf.end(), in.sig.begin(), in.sig.end());
    }
    // ... outputs, locktime
    return buf;
}
```

### SWE skills to develop

- Writing a **FlatBuffers schema** (`.fbs` file) and running `flatc` to generate C++ headers.
- **Protocol versioning**: how to add fields to a wire format without breaking old nodes.  
  FlatBuffers handles this with default values; understand the rules.
- **Differential fuzzing**: run two parsers on the same input, confirm identical output.

### Security angle

- **Integer overflow in length fields**: `uint32_t len = msg->length()` then  
  `buf.resize(len + HEADER_SIZE)` — if `len` is `UINT32_MAX`, the addition wraps to a  
  tiny number and the subsequent write overflows. Always check: `if (len > MAX_MSG_SIZE)`.
- **The verifier is not optional**: study CVE-2021-9800 (FlatBuffers exploit) to  
  understand what happens when you skip it.

### YouTube videos to watch

- Search: **"FlatBuffers explained Google developers"**
- Search: **"Binary protocol design CppCon"**
- Search: **"Protocol Buffers vs FlatBuffers vs Cap'n Proto"** — any comparison talk

### Phase 4 mini-project

Define a FlatBuffers schema with three message types (Ping, ChatMessage, Transaction).  
Build a framed TCP server that reads Yamux-framed FlatBuffers, verifies each, dispatches  
to a handler, and responds. Fuzz the parser with libFuzzer. Fix every crash.

---

## Phase 5 — Distributed Systems and P2P Networking (Weeks 23–29)

### Concepts to internalize

- **Kademlia DHT**: a distributed key-value store where nodes are identified by 256-bit  
  IDs. XOR distance determines routing. No central authority.
  - XOR distance: `d(a,b) = a XOR b`. It is symmetric and satisfies the triangle inequality.
  - k-buckets: each bucket holds at most k=20 peers whose XOR distance falls in a specific  
    bit range from your own ID.
  - Lookup complexity: O(log n) hops to find any node in a network of n nodes.
- **GossipSub**: a publish-subscribe protocol for P2P meshes.
  - Peers subscribe to topics and form a sparse mesh (D=6 connections per topic).
  - Message forwarding is epidemic: each peer forwards to all mesh members except sender.
  - Duplicate suppression: every peer maintains a seen-cache of recent message IDs.
  - Peer scoring prevents spam and lazy peers from staying in the mesh.
- **DHT vs GossipSub**: DHT is for finding nodes/data. GossipSub is for broadcasting data  
  to all subscribers of a topic. They serve different functions. Use both.
- **Eclipse attack**: when all of a node's connections are controlled by an attacker,  
  the node sees only attacker-provided data and is eclipsed from the real network.
- **Sybil attack**: an attacker creates millions of fake identities to outvote or flood real nodes.

### Code patterns to memorize

```cpp
// Pattern 1: XOR distance and bucket index
using NodeId = std::array<uint8_t, 32>;

NodeId XorDistance(const NodeId& a, const NodeId& b) {
    NodeId d;
    for (size_t i = 0; i < 32; ++i) d[i] = a[i] ^ b[i];
    return d;
}

// Which k-bucket does this peer belong to?
// = position of the most significant bit in the XOR distance
int BucketIndex(const NodeId& local, const NodeId& peer) {
    NodeId dist = XorDistance(local, peer);
    for (int b = 0; b < 32; ++b) {
        if (dist[b] == 0) continue;
        return b * 8 + __builtin_clz(dist[b]) - (sizeof(unsigned) - 1) * 8;
    }
    return 255;  // Same ID as self — should not happen
}

// Pattern 2: k-bucket with LRS eviction
struct KBucket {
    static constexpr size_t K = 20;
    std::deque<PeerInfo> peers;  // front = least-recently-seen

    bool TryInsert(PeerInfo newcomer, auto ping_fn) {
        // Already known? Move to back (most-recently-seen).
        auto it = std::ranges::find_if(peers, [&](auto& p){ return p.id == newcomer.id; });
        if (it != peers.end()) { peers.erase(it); peers.push_back(newcomer); return true; }
        if (peers.size() < K)  { peers.push_back(newcomer); return true; }
        // Full: ping LRS. If dead, replace. If alive, discard newcomer.
        // ping_fn returns true if peer responds.
        if (!ping_fn(peers.front())) { peers.pop_front(); peers.push_back(newcomer); return true; }
        return false;  // LRS is alive; newcomer discarded (Kademlia spec)
    }
};

// Pattern 3: GossipSub seen-cache (lock-free using atomic operations)
class SeenCache {
    static constexpr size_t CAPACITY = 10'000;
    std::array<std::atomic<uint64_t>, CAPACITY> slots{};
public:
    // Returns true if the ID is novel (not seen before)
    bool InsertIfNovel(uint64_t msg_id) {
        size_t idx = msg_id % CAPACITY;
        uint64_t expected = 0;
        // CAS: if slot is empty (0), store msg_id and return true (novel)
        if (slots[idx].compare_exchange_strong(expected, msg_id,
                std::memory_order_acq_rel)) return true;
        return expected != msg_id;  // Collision: treat as novel but imprecise
    }
};

// Pattern 4: Peer scoring update
struct PeerScore {
    double p1_time_connected;      // Seconds connected (capped)
    double p2_first_delivery;      // Valid messages delivered first
    double p3_mesh_delivery;       // Messages delivered within mesh
    double p4_misbehavior;         // Invalid sigs, timeouts, protocol violations

    static constexpr double W1 = 0.5, W2 = 2.0, W3 = 1.0, W4 = -10.0;

    double Total() const {
        return W1*p1_time_connected + W2*p2_first_delivery +
               W3*p3_mesh_delivery + W4*p4_misbehavior;
    }
    bool ShouldDisconnect() const { return Total() < -100.0; }
};
```

### SWE skills to develop

- **State machine modeling**: draw a finite state machine for peer lifecycle  
  (Connecting → Handshaking → Active → Draining → Closed). Implement it as a `std::variant`.
- **Deterministic simulation testing**: run two nodes in the same process connected  
  via `socketpair()` to test the full protocol without a real network.
- **Wireshark**: capture and decode your own protocol frames.

### Security angle

- **Eclipse defense**: maintain a per-subnet connection counter. If more than 4 connections  
  come from the same /24, reject new ones from that subnet.
- **Sybil defense**: proof-of-work on peer IDs. A valid node ID must have its  
  SHA-256 hash start with N zero bits. This makes generating millions of IDs expensive.
- **Routing table poisoning**: validate that a node's reported ID actually matches  
  the public key they authenticate with. Never trust a self-reported ID.

### YouTube videos to watch

- Search: **"Kademlia: A Peer-to-Peer Information System"** — original paper walkthrough
- Search: **"How Bitcoin P2P network works"** — any technical breakdown
- Search: **"GossipSub libp2p protocol"** — Protocol Labs talks
- Search: **"Distributed systems MIT 6.824"** — Robert Morris lectures (full course on YouTube)

### Phase 5 mini-project

Build a two-process Kademlia DHT. Process A stores a value under key K.  
Process B, knowing only Process A's address, finds that value using FIND_NODE  
and FIND_VALUE RPCs. Add a third process C that tries to poison A's routing  
table with a fake ID. Verify C's poisoning attempt is rejected.

---

## Phase 6 — Applied Cryptography (Weeks 30–37)

This is the longest phase. Cryptography done wrong is worse than no cryptography.

### Concepts to internalize

- **Symmetric encryption** (AEAD): encrypts and authenticates in one operation.  
  ChaCha20-Poly1305 is the primitive. It takes a key (32 bytes), a nonce (12 bytes),  
  a plaintext, and optional associated data. The output is ciphertext + 16-byte tag.  
  Decryption fails (returns error) if the tag doesn't match.
- **Key nonce reuse is catastrophic**: reusing the same (key, nonce) pair for two  
  different plaintexts with ChaCha20 allows an attacker to XOR the ciphertexts  
  and cancel the keystream, recovering both plaintexts. The Double Ratchet prevents this  
  by generating a new unique message key for every single message.
- **X25519**: Diffie-Hellman key exchange on Curve25519. Alice has `(a_priv, a_pub)`,  
  Bob has `(b_priv, b_pub)`. Shared secret = `X25519(a_priv, b_pub)` = `X25519(b_priv, a_pub)`.
- **Ed25519**: digital signature scheme. `sign(private_key, message)` → 64-byte signature.  
  `verify(public_key, message, signature)` → bool.
- **HKDF**: a key derivation function. Takes input key material (not necessarily uniform),  
  a salt, and a context string, produces uniform pseudorandom output bytes.
- **X3DH key agreement**: lets you establish a shared secret with an offline peer using  
  their pre-published key bundle. The result is identical to what the offline peer will  
  compute when they come online.
- **Double Ratchet**: maintains two alternating KDF chains. The DH ratchet heals the  
  session after compromise. The symmetric ratchet generates per-message keys.  
  Forward secrecy: old keys are deleted immediately after use.  
  Post-compromise security: even if current keys are leaked, future messages are safe  
  once the DH ratchet turns.
- **`sodium_memzero()`**: securely clears memory. `memset()` can be optimized out by  
  the compiler because the memory is "never read again." `sodium_memzero()` is barrier-  
  protected and guaranteed to execute.
- **Merkle trees**: a binary tree where every leaf is a hash of data, every internal  
  node is a hash of its two children, and the root is a commitment to all the data.  
  A Merkle proof of inclusion is O(log n) hashes.

### Code patterns to memorize

```cpp
#include <sodium.h>

// Pattern 1: AEAD encrypt/decrypt with ChaCha20-Poly1305
std::vector<uint8_t> Encrypt(const std::array<uint8_t,32>& key,
                              const std::array<uint8_t,12>& nonce,
                              std::span<const uint8_t> plaintext,
                              std::span<const uint8_t> ad = {}) {
    std::vector<uint8_t> ct(plaintext.size() + crypto_aead_chacha20poly1305_ietf_ABYTES);
    unsigned long long ct_len;
    crypto_aead_chacha20poly1305_ietf_encrypt(
        ct.data(), &ct_len,
        plaintext.data(), plaintext.size(),
        ad.data(), ad.size(),
        nullptr,    // nsec — unused
        nonce.data(), key.data());
    ct.resize(ct_len);
    return ct;
}

bool Decrypt(const std::array<uint8_t,32>& key,
             const std::array<uint8_t,12>& nonce,
             std::span<const uint8_t> ciphertext,
             std::vector<uint8_t>& out,
             std::span<const uint8_t> ad = {}) {
    out.resize(ciphertext.size());
    unsigned long long pt_len;
    int rc = crypto_aead_chacha20poly1305_ietf_decrypt(
        out.data(), &pt_len,
        nullptr,
        ciphertext.data(), ciphertext.size(),
        ad.data(), ad.size(),
        nonce.data(), key.data());
    if (rc != 0) return false;
    out.resize(pt_len);
    return true;
}

// Pattern 2: X25519 key exchange
struct X25519KeyPair {
    std::array<uint8_t, crypto_scalarmult_SCALARBYTES> priv;
    std::array<uint8_t, crypto_scalarmult_BYTES>       pub;

    static X25519KeyPair Generate() {
        X25519KeyPair kp;
        crypto_scalarmult_base(kp.pub.data(), kp.priv.data());  // pub = G * priv
        return kp;
    }
};
std::array<uint8_t,32> DH(const std::array<uint8_t,32>& priv,
                           const std::array<uint8_t,32>& their_pub) {
    std::array<uint8_t,32> shared;
    crypto_scalarmult(shared.data(), priv.data(), their_pub.data());
    return shared;
}

// Pattern 3: Double Ratchet symmetric chain step
struct ChainStep {
    std::array<uint8_t,32> next_chain_key;
    std::array<uint8_t,32> message_key;
};
ChainStep RatchetChain(const std::array<uint8_t,32>& chain_key) {
    ChainStep out;
    // Message key: HMAC-SHA256(chain_key, 0x01)
    crypto_auth_hmacsha256_state s;
    crypto_auth_hmacsha256_init(&s, chain_key.data(), 32);
    uint8_t tag = 0x01;
    crypto_auth_hmacsha256_update(&s, &tag, 1);
    crypto_auth_hmacsha256_final(&s, out.message_key.data());
    // Next chain key: HMAC-SHA256(chain_key, 0x02)
    crypto_auth_hmacsha256_init(&s, chain_key.data(), 32);
    tag = 0x02;
    crypto_auth_hmacsha256_update(&s, &tag, 1);
    crypto_auth_hmacsha256_final(&s, out.next_chain_key.data());
    // CRITICAL: erase the input chain key immediately
    sodium_memzero(const_cast<uint8_t*>(chain_key.data()), 32);
    return out;
}

// Pattern 4: X3DH initiation (Bob reaches offline Alice)
struct X3DHResult {
    std::array<uint8_t,32> shared_key;
    std::array<uint8_t,32> ephemeral_pub;
    uint32_t opk_id;
};
X3DHResult InitiateX3DH(const X25519KeyPair& my_identity,
                          const X3DHBundle& their_bundle) {
    X25519KeyPair ek = X25519KeyPair::Generate();  // Fresh ephemeral key

    // Four DH computations — XOR cancel if any key is reused
    auto dh1 = DH(ek.priv,          their_bundle.spk);
    auto dh2 = DH(my_identity.priv, their_bundle.ik);
    auto dh3 = DH(ek.priv,          their_bundle.ik);
    auto dh4 = DH(ek.priv,          their_bundle.opk);

    // Concatenate: 128 bytes of DH output
    std::vector<uint8_t> ikm;
    ikm.insert(ikm.end(), dh1.begin(), dh1.end());
    ikm.insert(ikm.end(), dh2.begin(), dh2.end());
    ikm.insert(ikm.end(), dh3.begin(), dh3.end());
    ikm.insert(ikm.end(), dh4.begin(), dh4.end());

    // HKDF to derive shared secret
    X3DHResult r;
    crypto_kdf_derive_from_key(r.shared_key.data(), 32, 1, "X3DH____", ikm.data());
    r.ephemeral_pub = ek.pub;
    r.opk_id = their_bundle.opk_id;

    // Erase ephemeral private key immediately
    sodium_memzero(ek.priv.data(), ek.priv.size());
    return r;
}

// Pattern 5: Ed25519 sign/verify
void SignMessage(const std::array<uint8_t,64>& signing_key,  // 64 bytes = priv+pub
                  std::span<const uint8_t> msg,
                  std::array<uint8_t,64>& sig_out) {
    crypto_sign_ed25519_detached(sig_out.data(), nullptr, msg.data(), msg.size(), signing_key.data());
}
bool VerifySignature(const std::array<uint8_t,32>& verify_key,
                      std::span<const uint8_t> msg,
                      const std::array<uint8_t,64>& sig) {
    return crypto_sign_ed25519_verify_detached(sig.data(), msg.data(), msg.size(), verify_key.data()) == 0;
}
```

### SWE skills to develop

- **Key lifecycle management**: create → use → rotate → zeroize. Document which keys  
  exist at which moment and which code paths touch them.
- **Constant-time comparisons**: never use `memcmp()` for comparing MACs or signatures.  
  Use `sodium_memcmp()` or `crypto_verify_32()` to prevent timing side-channels.
- **Threat modeling for cryptographic systems**: draw a diagram of every secret that  
  exists, who can access it, and what happens if it leaks.

### Security angle

- **Nonce reuse**: the most common real-world failure in AEAD deployments. The Double  
  Ratchet's per-message keys make nonce reuse impossible by design.
- **Key commitment attacks**: some AEAD schemes allow a ciphertext to decrypt under two  
  different keys. ChaCha20-Poly1305 is vulnerable; mitigate by hashing the key into AD.
- **Side-channel attacks**: `if (computed_mac[i] != expected_mac[i]) return false;` leaks  
  timing information. Use `sodium_memcmp()`.
- **Cold-boot attacks**: encryption keys in RAM can be recovered if an attacker gets  
  physical access to powered-off hardware. `sodium_memzero()` + `sodium_mlock()` mitigate.

### YouTube videos to watch

- Search: **"Double Ratchet Algorithm explained"** — any Signal Protocol talk
- Search: **"X3DH Extended Triple Diffie-Hellman Signal"**
- Search: **"Cryptography 1 Stanford Coursera Dan Boneh"** — free on YouTube, essential
- Search: **"ChaCha20 Poly1305 explained"**
- Search: **"Applied Cryptography Christoph Thalheim"** — CppCon talks
- Search: **"What is a Merkle tree"** — MIT blockchain course

### Phase 6 mini-project

Build a two-process E2EE chat system. Process A generates key bundles and publishes  
them. Process B performs X3DH to derive a shared key. Both initialize Double Ratchet  
sessions. Exchange 10 messages in each direction. Verify that recovering a message key  
from memory does NOT allow decrypting future messages (forward secrecy). Zeroize all  
intermediate keys with `sodium_memzero()` and verify with a memory debugger.

---

## Phase 7 — UTXO Consensus and Blockchain Ledger (Weeks 38–44)

### Concepts to internalize

- **UTXO model**: there are no accounts. Value exists as discrete "coins" (UTXOs).  
  A transaction consumes some UTXOs (inputs) and creates new UTXOs (outputs).  
  The sum of input values must be >= sum of output values. The difference is the fee.
- **Double-spend**: trying to spend the same UTXO twice. Prevented by checking the  
  UTXO set before accepting a transaction.
- **Mempool**: the set of valid, unconfirmed transactions waiting to be included in a block.  
  Ordered by fee density (fee / byte). Miners/validators take the highest-density first.
- **Chain reorganization (reorg)**: when a competing chain branch becomes the heaviest,  
  you must roll back all blocks from the current tip to the common ancestor, then apply  
  the new branch. This is the hardest correctness problem in the system.
- **Heaviest chain rule**: the valid chain with the most accumulated proof-of-work wins.  
  Not the longest chain — the heaviest.
- **Consensus vs policy**: consensus rules are enforced by every node (if you violate  
  them, your block is rejected). Policy rules are local (e.g., mempool size cap, min fee).

### Code patterns to memorize

```cpp
// Pattern 1: Transaction validation pipeline
enum class ValidationResult { OK, STRUCTURAL_ERROR, DOUBLE_SPEND,
                               INVALID_SIGNATURE, INFLATION };

ValidationResult ValidateTx(const Transaction& tx, const UTXOSet& utxos) {
    // Step 1: Structural checks
    if (tx.vin.empty() || tx.vout.empty()) return ValidationResult::STRUCTURAL_ERROR;
    size_t tx_size = EstimateSize(tx);
    if (tx_size > 100'000) return ValidationResult::STRUCTURAL_ERROR;  // 100KB limit
    for (auto& out : tx.vout) {
        if (out.amount == 0) return ValidationResult::STRUCTURAL_ERROR;
        if (out.amount > MAX_SUPPLY)   return ValidationResult::STRUCTURAL_ERROR;
    }

    // Step 2: Double-spend check
    uint64_t total_in = 0;
    std::unordered_set<OutPoint> seen_inputs;
    for (auto& in : tx.vin) {
        OutPoint op{in.txid, in.vout};
        if (!seen_inputs.insert(op).second) return ValidationResult::DOUBLE_SPEND;  // Same-tx double-spend
        auto coin = utxos.GetCoin(op);
        if (!coin) return ValidationResult::DOUBLE_SPEND;  // UTXO doesn't exist or already spent
        total_in += coin->amount;
    }

    // Step 3: Signature validation
    for (size_t i = 0; i < tx.vin.size(); ++i) {
        auto coin = utxos.GetCoin({tx.vin[i].txid, tx.vin[i].vout});
        auto sighash = ComputeSigHash(tx, i);  // Hash of the tx with this input's commitment
        if (!VerifySignature(coin->pubkey_hash, sighash, tx.vin[i].sig))
            return ValidationResult::INVALID_SIGNATURE;
    }

    // Step 4: Inflation check
    uint64_t total_out = 0;
    for (auto& out : tx.vout) total_out += out.amount;
    if (total_out > total_in) return ValidationResult::INFLATION;

    return ValidationResult::OK;
}

// Pattern 2: Chain reorganization (the hard one — memorize the shape)
bool Reorganize(BlockIndex* new_tip, BlockIndex* current_tip, ChainState& state) {
    // Find common ancestor
    BlockIndex* fork = FindCommonAncestor(new_tip, current_tip);
    if (!fork) return false;

    // Collect blocks to disconnect (current chain after fork point)
    std::vector<Block> to_disconnect;
    for (auto* b = current_tip; b != fork; b = b->prev)
        to_disconnect.push_back(LoadBlock(b->hash));

    // Collect blocks to connect (new chain after fork point)
    std::vector<Block> to_connect;
    for (auto* b = new_tip; b != fork; b = b->prev)
        to_connect.push_back(LoadBlock(b->hash));
    std::ranges::reverse(to_connect);

    // Save checkpoint in case we need to abort
    auto saved_utxo_root = state.utxo_cache.CurrentRoot();

    // Disconnect old blocks: un-spend outputs, un-create outputs
    for (auto& block : to_disconnect) {
        if (!DisconnectBlock(block, state)) {
            // Restore checkpoint and abort
            state.utxo_cache.RestoreRoot(saved_utxo_root);
            return false;
        }
        // Re-inject block's transactions into mempool
        for (auto& tx : block.txs) mempool.AddTx(tx);
    }

    // Connect new blocks: validate and apply each
    for (auto& block : to_connect) {
        if (!ConnectBlock(block, state)) {
            // Validation failure: abort, restore, ban the peer
            state.utxo_cache.RestoreRoot(saved_utxo_root);
            BanPeer(source_peer_id);
            return false;
        }
        // Remove these txs from mempool (they're now confirmed)
        for (auto& tx : block.txs) mempool.RemoveTx(tx.txid);
    }
    return true;
}

// Pattern 3: Mempool fee-density ordering (multi-index)
#include <boost/multi_index_container.hpp>
#include <boost/multi_index/indexed_by.hpp>
#include <boost/multi_index/ordered_index.hpp>
struct FeeDensityKey {
    double operator()(const MempoolEntry& e) const {
        return double(e.fee) / double(e.vsize);
    }
};
using MempoolIndex = boost::multi_index_container<
    MempoolEntry,
    boost::multi_index::indexed_by<
        boost::multi_index::hashed_unique<
            boost::multi_index::member<MempoolEntry, TxId, &MempoolEntry::txid>>,
        boost::multi_index::ordered_non_unique<FeeDensityKey>
    >
>;
```

### SWE skills to develop

- **State rollback design**: before any destructive state mutation, snapshot the old state  
  or use a journal (like RocksDB's WriteBatch) so you can restore on failure.
- **Property-based testing**: use a library like RapidCheck to generate random transaction  
  graphs and verify the validator accepts/rejects correctly.
- **Consensus test vectors**: take Bitcoin's test vectors (from `test/functional/`) and  
  run them through your validator. Your results must match Bitcoin's.

### Security angle

- **Time-lock bypass**: a transaction with `locktime` in the future must be rejected if  
  included in a block before that time. Always check `locktime` against block height/time.
- **Coinbase maturity**: freshly minted coins must not be spendable for 100 blocks.  
  Without this check, a reorg can cause double-spends of coinbase outputs.
- **Block witholding**: a miner finds a valid block but withholds it to mine on top  
  secretly, then releases both blocks to cause a reorg. Detect via block timestamp analysis.

### YouTube videos to watch

- Search: **"Bitcoin UTXO model explained"** — Andreas Antonopoulos
- Search: **"Bitcoin Script explained"**
- Search: **"Chain reorganization bitcoin"** — any technical talk
- Search: **"MIT 15.S12 Bitcoin Blockchain lecture"**

### Phase 7 mini-project

Build a single-process UTXO ledger. Create genesis block. Process 5 blocks with  
transactions. Force a reorg: present a competing chain of length 3 that branches  
at block 2. Verify the UTXO set state after reorg matches manual calculation.  
Test the double-spend rejection path. Test the inflation rejection path.

---

## Phase 8 — RocksDB and Persistent Storage (Weeks 45–48)

### Concepts to internalize

- **LSM-tree**: write-optimized tree structure. Writes go to an in-memory MemTable.  
  When full, MemTable flushes to an L0 SST file. Background compaction merges  
  SST files, maintaining sort order and removing deletions.
- **Write-Ahead Log (WAL)**: every write is logged to a sequential file before  
  being applied. On crash, RocksDB replays the WAL to reconstruct the MemTable.
- **Column Families (CF)**: separate key-value spaces within one DB instance.  
  Each CF has its own MemTable and SST files but shares the WAL and block cache.
- **`WriteBatch`**: atomically write multiple keys (possibly across CFs) in one operation.  
  Either all succeed or none do.
- **Bloom filter**: a probabilistic data structure that answers "is this key definitely  
  absent?" in O(1). Eliminates disk reads for UTXO lookups of spent outputs.
- **Snapshot**: a point-in-time view of the DB. Gets and iterators against a snapshot see  
  the state at snapshot creation time, regardless of concurrent writes.

### Code patterns to memorize

```cpp
#include <rocksdb/db.h>
#include <rocksdb/options.h>
#include <rocksdb/write_batch.h>
#include <rocksdb/slice.h>

// Pattern 1: Open DB with multiple column families
rocksdb::DB* db;
std::vector<rocksdb::ColumnFamilyHandle*> handles;

rocksdb::Options opts;
opts.create_if_missing = true;
opts.create_missing_column_families = true;
opts.IncreaseParallelism(std::thread::hardware_concurrency());

rocksdb::BlockBasedTableOptions tbl;
tbl.filter_policy.reset(rocksdb::NewBloomFilterPolicy(10, false));
opts.table_factory.reset(rocksdb::NewBlockBasedTableFactory(tbl));

std::vector<rocksdb::ColumnFamilyDescriptor> cfs = {
    {rocksdb::kDefaultColumnFamilyName, {}},
    {"utxo",     {}},
    {"messages", {}},
    {"metadata", {}},
    {"state_channels", {}},
};
auto s = rocksdb::DB::Open(opts, "/data/aether", cfs, &handles, &db);
assert(s.ok());

auto* utxo_cf    = handles[1];
auto* msg_cf     = handles[2];
auto* meta_cf    = handles[3];

// Pattern 2: Atomic multi-CF write (consensus critical — sync=true)
bool CommitBlock(const Block& block, const UTXODiff& diff) {
    rocksdb::WriteBatch batch;
    // Add new UTXOs
    for (auto& [op, coin] : diff.created) {
        batch.Put(utxo_cf, SerializeKey(op), SerializeCoin(coin));
    }
    // Remove spent UTXOs
    for (auto& op : diff.spent) {
        batch.Delete(utxo_cf, SerializeKey(op));
    }
    // Store block header in metadata
    batch.Put(meta_cf, SerializeKey(block.hash), SerializeHeader(block.header));

    rocksdb::WriteOptions wo;
    wo.sync = true;  // fsync — guarantees durability before returning
    auto s = db->Write(wo, &batch);
    return s.ok();
}

// Pattern 3: UTXO point lookup with snapshot (reads consistent view)
std::optional<Coin> GetCoin(const OutPoint& op) {
    auto* snap = db->GetSnapshot();
    rocksdb::ReadOptions ro;
    ro.snapshot = snap;

    std::string val;
    auto s = db->Get(ro, utxo_cf, SerializeKey(op), &val);
    db->ReleaseSnapshot(snap);

    if (!s.ok()) return std::nullopt;
    return DeserializeCoin(val);
}

// Pattern 4: Message CF write (async, sync=false — allows batching)
void StoreMessage(const EncryptedMsg& msg) {
    rocksdb::WriteOptions wo;
    wo.sync = false;  // WAL written but not fsynced — up to ~15ms exposure on crash
    db->Put(wo, msg_cf, SerializeKey(msg.id), SerializeMsg(msg));
}
```

### SWE skills to develop

- **`db_bench`**: RocksDB's built-in benchmark tool. Run it against your configuration  
  before writing code, to understand your hardware's baseline.
- **Compaction monitoring**: `db->GetProperty("rocksdb.stats", &stats)` — read it. Know  
  what L0 file count, write amplification, and compaction pending bytes mean.
- **Column family isolation**: simulate a crash during compaction of one CF.  
  Verify the other CFs are unaffected after WAL replay.

### Security angle

- **UTXO set bloat**: an attacker creates millions of tiny UTXOs (dust outputs) to fill  
  your disk. Set a minimum output value (dust limit). Reject outputs below it.
- **WAL tampering**: if the WAL file is corrupted by an attacker with local access,  
  RocksDB will replay garbage. Use RocksDB's WAL CRC verification.

### YouTube videos to watch

- Search: **"RocksDB internals Facebook engineering"**
- Search: **"Log Structured Merge Tree explained"**
- Search: **"Designing Data-Intensive Applications Kleppmann talk"**
- Search: **"LevelDB and RocksDB architecture"**

### Phase 8 mini-project

Plug your Phase 7 UTXO ledger into RocksDB. Create the CF topology. Run  
100,000 transaction validates and commits. Simulate a crash (kill -9 during  
a commit). Restart. Verify the UTXO set integrity by comparing against an  
in-memory reference copy maintained in parallel.

---

## Phase 9 — Security Engineering and Adversarial Hardening (Weeks 49–53)

### Concepts to internalize (attack-first thinking)

- **Eclipse attack**: attacker monopolizes your peer connections → you see only their view.  
  Mitigation: hard cap per /24 subnet. Maintain hardcoded seed nodes. Vary outbound  
  connections across different AS numbers.
- **Sybil attack**: attacker creates fake identities → floods messaging layer.  
  Mitigation: economic proof-of-work on node IDs, or staking requirement.
- **Slowloris**: attacker sends partial frames at 1 byte/10s → holds your connection slot.  
  Mitigation: io_uring TIMEOUT — kill any connection that doesn't complete a frame in 2s.
- **Memory exhaustion (mempool flooding)**: attacker sends millions of tiny zero-fee txs.  
  Mitigation: 300MB cap, evict by fee density, track origin IPs.
- **CPU exhaustion (signature bombing)**: attacker sends transactions with expensive  
  signature verifications (millions of them). Mitigation: rate-limit signature verifications  
  per peer, check syntax before signatures (cheap before expensive).
- **Transaction malleability**: attacker mutates a transaction's bytes (specifically the  
  signature) to change its txid without invalidating it. Mitigation: use SegWit-style  
  txid that excludes signature data.
- **Replay attacks**: a transaction valid on network A is rebroadcast on network B.  
  Mitigation: include chain ID in sighash.
- **MEV (Maximal Extractable Value)**: validators see your unconfirmed transaction and  
  insert their own transaction ahead of yours. Mitigation: commit-reveal schemes.

### Code patterns to memorize

```cpp
// Pattern 1: Rate limiter (token bucket) — per peer, per operation
class TokenBucket {
    double tokens;
    double max_tokens;
    double refill_rate;  // tokens per second
    std::chrono::steady_clock::time_point last_refill;

public:
    TokenBucket(double max, double per_sec)
        : tokens(max), max_tokens(max), refill_rate(per_sec)
        , last_refill(std::chrono::steady_clock::now()) {}

    bool Consume(double cost = 1.0) {
        auto now = std::chrono::steady_clock::now();
        double elapsed = std::chrono::duration<double>(now - last_refill).count();
        tokens = std::min(max_tokens, tokens + elapsed * refill_rate);
        last_refill = now;
        if (tokens < cost) return false;  // Rate limited
        tokens -= cost;
        return true;
    }
};

// Pattern 2: Subnet connection counter — Eclipse prevention
class SubnetCounter {
    std::unordered_map<uint32_t, int> counts;  // /24 → count
    static constexpr int MAX_PER_SUBNET = 4;

    static uint32_t SubnetOf(uint32_t ipv4) { return ipv4 & 0xFFFFFF00; }
public:
    bool Allow(uint32_t ipv4) {
        return counts[SubnetOf(ipv4)] < MAX_PER_SUBNET;
    }
    void Add(uint32_t ipv4) { ++counts[SubnetOf(ipv4)]; }
    void Remove(uint32_t ipv4) { --counts[SubnetOf(ipv4)]; }
};

// Pattern 3: libFuzzer target — the shape to memorize
extern "C" int LLVMFuzzerTestOneInput(const uint8_t* data, size_t size) {
    if (size < 12) return 0;  // Too small for even a header
    std::span<const uint8_t> raw{data, size};

    // Run through the full parser pipeline — must never crash or leak
    flatbuffers::Verifier v(data, size);
    if (Aether::Schemas::VerifyMessageBuffer(v)) {
        auto* msg = Aether::Schemas::GetMessage(data);
        // Call all dispatch paths with the fuzzed input
        DispatchMessage(msg);
    }
    return 0;
}
```

### SWE skills to develop

- **Threat modeling with STRIDE**: for every component, enumerate Spoofing, Tampering,  
  Repudiation, Information Disclosure, Denial of Service, and Elevation of Privilege risks.
- **`AFL++` and `libFuzzer`**: fuzzing is not optional. Every parser must have a fuzzing  
  harness. Run for at least 24 hours before declaring a parser safe.
- **Static analysis**: run Clang Static Analyzer (`scan-build`) and Coverity on every commit.  
  Zero false-negative tolerance on memory safety warnings.
- **`ASan` + `LSan` + `UBSan` + `TSan`**: know what each sanitizer catches and when to use each.

### Security angle

Become the attacker. For each component you build:
1. List every input it accepts from an untrusted peer.
2. For each input: what happens if it is maximum size? Zero size? All zeros? Random bytes?
3. Can an attacker trigger O(n²) behavior by crafting inputs? (quadratic complexity attacks)
4. Can an attacker trigger an allocation of `SIZE_MAX` bytes?
5. Can an attacker hold a lock indefinitely?

### YouTube videos to watch

- Search: **"Threat modeling for developers"** — Microsoft Security channel
- Search: **"Fuzzing with libFuzzer LLVM"** — official LLVM talks
- Search: **"Eclipse attack Bitcoin P2P"** — academic presentations
- Search: **"CppCon 2018 Security vulnerabilities C++"**
- Search: **"What is a Sybil attack"** — any distributed systems security talk
- Search: **"AFL fuzzing tutorial 2023"**

### Phase 9 mini-project

Attack your own Phase 4 parser. Write 10 hand-crafted malformed inputs targeting:  
max-length overflow, zero-length payload, mismatched length field, invalid magic bytes,  
and negative-encoded unsigned length (if parsed incorrectly). All must be rejected  
gracefully. Then fuzz for 1 hour. Fix every crash. Re-fuzz.

---

## Phase 10 — FFI, Build Systems, and Integration (Weeks 54–56)

### Concepts to internalize

- **`extern "C"`**: disables C++ name mangling so the symbol is callable from C, Rust,  
  Python, etc. Required for any public API of your node.
- **Opaque pointers**: the external API exposes `typedef struct aether_node_t aether_node_t;`  
  — callers see only a pointer, not the internal layout. Prevents ABI fragility.
- **CMake `target_link_libraries`**: how to link a Rust static library into a C++ binary.  
  You need both the `.a` file and Rust's runtime dependencies (`pthread`, `dl`, `m`).
- **`Napi::AsyncWorker`**: runs expensive C++ work on a thread pool without blocking  
  Node.js's V8 event loop. Calls `OnOK()` on the main thread when complete.
- **Sanitizer compatibility with FFI**: ASAN with Rust code requires careful configuration.  
  Use `ASAN_OPTIONS=detect_leaks=0` when running cross-language code.

### Code patterns to memorize

```cpp
// Pattern 1: The complete C FFI header (write this from memory)
extern "C" {
    typedef struct aether_node_t aether_node_t;

    aether_node_t* aether_node_init(const char* db_path, uint16_t port);
    void           aether_node_start(aether_node_t* node);
    void           aether_node_shutdown(aether_node_t* node);
    void           aether_node_free(aether_node_t* node);

    int32_t aether_inject_transaction(
        aether_node_t* node, const uint8_t* raw_tx, uint32_t len);

    typedef void (*message_cb_t)(const uint8_t* msg, uint32_t len, void* ctx);
    void aether_register_message_callback(
        aether_node_t* node, message_cb_t cb, void* ctx);
}

// Pattern 2: Implementation (hides the C++ types)
aether_node_t* aether_node_init(const char* db_path, uint16_t port) {
    try {
        // AetherNode is our real C++ class
        auto* node = new AetherNode(db_path, port);
        return reinterpret_cast<aether_node_t*>(node);
    } catch (...) {
        return nullptr;  // Never propagate exceptions across FFI boundary
    }
}
void aether_node_free(aether_node_t* node) {
    delete reinterpret_cast<AetherNode*>(node);
}
int32_t aether_inject_transaction(aether_node_t* node,
                                   const uint8_t* raw, uint32_t len) {
    try {
        auto* n = reinterpret_cast<AetherNode*>(node);
        std::span<const uint8_t> tx_bytes{raw, len};
        return n->InjectTransaction(tx_bytes) ? 0 : -1;
    } catch (...) {
        return -2;
    }
}

// Pattern 3: CMakeLists.txt for cross-language build
cmake_minimum_required(VERSION 3.25)
project(aether CXX)
set(CMAKE_CXX_STANDARD 23)

add_executable(aether_node
    src/main.cpp src/node.cpp src/consensus.cpp
    src/crypto.cpp src/network.cpp src/storage.cpp)

# RocksDB
find_package(RocksDB REQUIRED)
target_link_libraries(aether_node PRIVATE RocksDB::rocksdb)

# Boost.Asio (header-only standalone)
target_include_directories(aether_node PRIVATE ${ASIO_INCLUDE_DIR})

# libsodium
find_package(PkgConfig REQUIRED)
pkg_check_modules(SODIUM REQUIRED libsodium)
target_link_libraries(aether_node PRIVATE ${SODIUM_LIBRARIES})

# Rust FFI library (libsignal or your custom Rust crate)
add_custom_target(rust_crypto
    COMMAND cargo build --release
    WORKING_DIRECTORY ${CMAKE_SOURCE_DIR}/rust/crypto
    BYPRODUCTS ${CMAKE_SOURCE_DIR}/rust/crypto/target/release/libcrypto_core.a)
add_dependencies(aether_node rust_crypto)
target_link_libraries(aether_node PRIVATE
    ${CMAKE_SOURCE_DIR}/rust/crypto/target/release/libcrypto_core.a
    pthread dl m)
```

### Phase 10 mini-project

Wrap your Phase 7+8 UTXO node behind the `extern "C"` API. Write a Python test  
script using `ctypes` that calls `aether_node_init`, injects 100 transactions via  
`aether_inject_transaction`, registers a callback, and verifies the callback fires.  
Run under ASAN. Fix every memory error at the FFI boundary.

---

## Phase 11 — Integration and Cold Build (Weeks 57–60)

This is the final exam. No notes. No tutorials open.

### The integration sequence

1. Start with an empty directory.
2. Build the event loop (Phase 2+3): epoll → Asio coroutines. Accept connections.
3. Add Yamux framing (Phase 4). Read and write Yamux frames. Test with `nc`.
4. Add FlatBuffers serialization. Add the verifier. Fuzz it.
5. Add Kademlia routing table and lookup (Phase 5).
6. Add GossipSub with two mesh instances (Phase 5).
7. Add libsodium crypto primitives (Phase 6). X3DH + Double Ratchet.
8. Add UTXO transaction model and validator (Phase 7).
9. Add RocksDB backend with four CFs (Phase 8).
10. Add mempool with multi-index and fee-density eviction.
11. Add chain reorganization.
12. Add peer scoring and automated banning.
13. Add the `extern "C"` API (Phase 10).
14. Write 50 integration tests covering every error path.
15. Run the full fuzzing suite overnight. Fix every crash.
16. Performance test: simulate 1,000 concurrent peers, 10,000 transactions per minute.

### Final benchmark targets

| Metric | Target |
|--------|--------|
| Peak concurrent peers | 5,000+ |
| Transaction validation throughput | 10,000 tx/sec |
| Message E2E latency (local network) | < 50ms |
| Block commit time (1MB block) | < 200ms |
| Mempool eviction under flood | Zero OOM kills |
| LibFuzzer crash count after 24h | Zero |

---

## Master Reference: Code Structures to Memorize Cold

These are the 15 code structures you must write from memory without reference:

```
1.  RAII resource wrapper (generic)
2.  enable_shared_from_this coroutine session with strand
3.  epoll reactor loop with EAGAIN/EINTR handling
4.  io_uring accept + read submission and CQ harvest
5.  PMR arena + lock-free chunk pool setup
6.  Yamux header parse + demux
7.  FlatBuffers verifier pattern (verify before any field access)
8.  XOR Kademlia distance + bucket index computation
9.  k-bucket insert with LRS ping-eviction
10. GossipSub seen-cache + peer score update
11. libsodium ChaCha20-Poly1305 encrypt/decrypt pair
12. X3DH four-DH computation + HKDF derivation
13. Double Ratchet chain step (HMAC-SHA256 × 2 + sodium_memzero)
14. UTXO transaction validation pipeline (4 steps)
15. RocksDB multi-CF WriteBatch atomic commit
```

---

## Master YouTube Playlist (search these exact strings)

**C++ Core**
- "CppCon 2019 Back to Basics RAII" — Kate Gregory
- "CppCon Back to Basics Smart Pointers"
- "C++ Weekly Jason Turner moves"
- "CppCon 2022 C++20 Coroutines"

**Systems**
- "io_uring Lord of the io_rings"
- "Beej's Guide to Network Programming"
- "Linux epoll edge triggered explained"

**Asio / Async**
- "Christopher Kohlhoff Asio coroutines"
- "CppCon Networking TS Asio"

**Distributed Systems**
- "MIT 6.824 Distributed Systems Robert Morris" (full course)
- "Kademlia P2P DHT explained"
- "GossipSub libp2p Protocol Labs"

**Cryptography**
- "Dan Boneh Cryptography I Stanford" (full course)
- "Double Ratchet Signal Protocol"
- "X3DH Extended Triple Diffie-Hellman"
- "ChaCha20 Poly1305 AEAD"

**Blockchain / UTXO**
- "Andreas Antonopoulos UTXO model"
- "MIT 15.S12 Bitcoin Blockchain"
- "Bitcoin chain reorganization explained"

**Storage**
- "RocksDB internals Facebook"
- "Log Structured Merge Tree explained"
- "Designing Data-Intensive Applications Kleppmann"

**Security**
- "Threat modeling STRIDE Microsoft"
- "AFL fuzzing tutorial libFuzzer"
- "CppCon 2018 security vulnerabilities C++"
- "Eclipse attack Bitcoin P2P network"

---

## Required Reading (books — in order)

| Book | Why |
|------|-----|
| *A Tour of C++* — Stroustrup | C++20 language foundations |
| *Effective Modern C++* — Meyers | Move semantics, smart pointers, lambdas |
| *C++ Concurrency in Action* — Williams | Threading, atomics, memory model |
| *The Linux Programming Interface* — Kerrisk | Every syscall you will use |
| *Designing Data-Intensive Applications* — Kleppmann | Storage, consensus, distributed systems |
| *Real-World Cryptography* — Wong | Applied crypto without the math overload |
| *Bitcoin and Cryptocurrency Technologies* — Narayanan | Free online, consensus models |
| *The Art of Unix Programming* — Raymond | How production systems are structured |

---

*End of curriculum. Build each phase. Pass each mini-project. Then build the whole  
system cold. That is the only measure of mastery.*
