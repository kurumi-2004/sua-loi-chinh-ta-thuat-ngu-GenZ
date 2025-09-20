// Dữ liệu câu hỏi và đáp án cho trò chơi
const gameData = {
    // Dữ liệu cho các chế độ chơi
    modes: {
        // Chế độ Sửa Nhanh (Speed Mode)
        speed: [
            {
                id: 1,
                content: "Hôm zui trờii mưa to vl lun á",
                correctAnswer: "Hôm nay trời mưa to vãi luôn á",
                timeLimit: 30,
                points: 10
            },
            {
                id: 2,
                content: "T đi hk mà zuiii ghê",
                correctAnswer: "Tôi đi học mà vui ghê",
                timeLimit: 30,
                points: 10
            },
            {
                id: 3,
                content: "Hnay mik vs bn í đu trend capcut nhaa",
                correctAnswer: "Hôm nay mình với bạn ấy đu trend CapCut nha",
                timeLimit: 30,
                points: 15
            }
        ],
        // Chế độ Soi Lỗi Ẩn (Hidden Errors)
        hidden: [
            {
                id: 1,
                content: "Hôm nay tôi đi học và gặp bạn cũ. Chúng tôi nói chuyện rất vui vẻ.",
                errors: ["gặp", "vui vẻ"],
                corrections: ["gặp", "vui vẻ"],
                points: 15
            },
            {
                id: 2,
                content: "Mình thích ăn phở bò và bánh mì buổi sáng. Đồ ăn Việt Nam rất ngon.",
                errors: ["phở", "bánh mì"],
                corrections: ["phở", "bánh mì"],
                points: 15
            }
        ],
        // Chế độ Giải Nghĩa (Slang Mode)
        slang: [
            {
                id: 1,
                term: "Trmúa",
                correctAnswer: "Thật sự",
                options: ["Thật sự", "Trời mưa", "Trưa nay", "Trả mua"],
                points: 10
            },
            {
                id: 2,
                term: "Chill",
                correctAnswer: "Thư giãn",
                options: ["Thư giãn", "Lạnh", "Hẹn hò", "Buồn"],
                points: 10
            },
            {
                id: 3,
                term: "Flex",
                correctAnswer: "Khoe khoang",
                options: ["Khoe khoang", "Uốn dẻo", "Tập thể dục", "Trang trí"],
                points: 10
            }
        ],
        // Chế độ Thách Đấu (PvP)
        pvp: [
            {
                id: 1,
                content: "Hnay t đi cf vs nyc mà k bt nói j luôn á",
                correctAnswer: "Hôm nay tôi đi cà phê với người yêu cũ mà không biết nói gì luôn á",
                timeLimit: 60,
                points: 20
            },
            {
                id: 2,
                content: "Tụi mik đi xem phim mà phim chán vl, ngủ gục lun",
                correctAnswer: "Tụi mình đi xem phim mà phim chán vãi, ngủ gục luôn",
                timeLimit: 60,
                points: 20
            }
        ],
        // Chế độ Câu Chuyện (Story Mode)
        story: {
            facebook: [
                {
                    id: 1,
                    content: "Hôm nay trời đẹp quá trời luôn, mik đi chơi với nhóm bạn thân từ sáng tới chiều mà vẫn k thấy mệt... thật sự là 1 ngày quá tuyệt vời, cám ơn các bạn đã luôn bên cạnh mik trong những lúc khó khăn nhất...",
                    correctAnswer: "Hôm nay trời đẹp quá trời luôn, mình đi chơi với nhóm bạn thân từ sáng tới chiều mà vẫn không thấy mệt... thật sự là một ngày quá tuyệt vời, cảm ơn các bạn đã luôn bên cạnh mình trong những lúc khó khăn nhất...",
                    platform: "facebook",
                    points: 25
                }
            ],
            tiktok: [
                {
                    id: 1,
                    content: "Đu trend mới nè ae 🔥🔥🔥 Ai cug làm đc hết á #xuhuong #capcut",
                    correctAnswer: "Đu trend mới nè anh em 🔥🔥🔥 Ai cũng làm được hết á #xuhuong #capcut",
                    platform: "tiktok",
                    points: 15
                }
            ],
            instagram: [
                {
                    id: 1,
                    content: "Check in quán mới khai trương 👉 Đồ ăn ngon xỉu lun #foodie #checkin #saigon #quanngon #doan #reviewdoan",
                    correctAnswer: "Check in quán mới khai trương 👉 Đồ ăn ngon xỉu luôn #foodie #checkin #saigon #quanngon #doan #reviewdoan",
                    platform: "instagram",
                    points: 15
                }
            ],
            chat: [
                {
                    id: 1,
                    content: "Ê m, tối nay t đi cf ko? Có thg A vs thg B rủ đó. Nma t ko bt m rảnh hk nữa",
                    correctAnswer: "Ê mày, tối nay tao đi cà phê không? Có thằng A với thằng B rủ đó. Nhưng mà tao không biết mày rảnh không nữa",
                    platform: "chat",
                    points: 20
                }
            ]
        }
    },
    // Mini quiz
    quizzes: {
        multipleChoice: [
            {
                id: 1,
                question: "Từ nào là đúng chính tả?",
                options: ["Ngỉ ngơi", "Nghĩ ngơi", "Nghỉ ngơi", "Nghị ngơi"],
                correctAnswer: "Nghỉ ngơi",
                points: 5
            },
            {
                id: 2,
                question: "Từ nào viết đúng chính tả?",
                options: ["Bởi zì", "Bởi vì", "Bởi dzì", "Bởi vỳ"],
                correctAnswer: "Bởi vì",
                points: 5
            }
        ],
        matching: [
            {
                id: 1,
                terms: ["Trmúa", "Chill", "Flex"],
                meanings: ["Thật sự", "Thư giãn", "Khoe khoang"],
                correctPairs: [
                    ["Trmúa", "Thật sự"],
                    ["Chill", "Thư giãn"],
                    ["Flex", "Khoe khoang"]
                ],
                points: 15
            }
        ],
        fillInTheBlank: [
            {
                id: 1,
                sentence: "Mình ____ đi học hôm nay",
                options: ["mún", "muốn", "muôn", "mon"],
                correctAnswer: "muốn",
                points: 5
            },
            {
                id: 2,
                sentence: "Bạn có thể ____ giúp mình bài tập này không?",
                options: ["gỉai", "giải", "giãi", "giái"],
                correctAnswer: "giải",
                points: 5
            }
        ]
    },
    // Dữ liệu cho chế độ cổ điển
    levels: [
        // Mức 1-10: Lỗi chính tả đơn giản
        {
            id: 1,
            content: "Hnay mik đi học mún xĩu",
            correctAnswer: "Hôm nay mình đi học muốn xỉu",
            options: [
                "Hôm nay mình đi học muốn xỉu",
                "Hôm nay mình đi học muốn xiu",
                "Hôm nay mik đi học muốn xỉu",
                "Hôm nay mình đi học mún xỉu"
            ],
            hint: "Sửa lại 'Hnay', 'mik' và 'mún'",
            type: "simple",
            timeLimit: 0
        },
        {
            id: 2,
            content: "Tui đi chơi vs bạn bè tối qua",
            correctAnswer: "Tôi đi chơi với bạn bè tối qua",
            options: [
                "Tôi đi chơi với bạn bè tối qua",
                "Tui đi chơi với bạn bè tối qua",
                "Tôi đi chơi vs bạn bè tối qua",
                "Tui đi chơi với bạn bè tối wa"
            ],
            hint: "Sửa lại 'Tui' và 'vs'",
            type: "simple",
            timeLimit: 0
        },
        {
            id: 3,
            content: "Trời mưa to wá trễ học mất",
            correctAnswer: "Trời mưa to quá trễ học mất",
            options: [
                "Trời mưa to quá trễ học mất",
                "Trời mưa to wá trễ học mất",
                "Trời mưa to quá trể học mất",
                "Trời mưa to wá trể học mất"
            ],
            hint: "Sửa lại 'wá' thành 'quá'",
            type: "simple",
            timeLimit: 0
        },
        {
            id: 4,
            content: "Bài tập khó wa đi à",
            correctAnswer: "Bài tập khó quá đi à",
            options: [
                "Bài tập khó quá đi à",
                "Bài tập khó wa đi à",
                "Bài tập khó quá đi ạ",
                "Bài tập khó wa đi ạ"
            ],
            hint: "Sửa lại 'wa' thành 'quá'",
            type: "simple",
            timeLimit: 0
        },
        {
            id: 5,
            content: "Tớ thik ăn kem socola lém",
            correctAnswer: "Tớ thích ăn kem socola lắm",
            options: [
                "Tớ thích ăn kem socola lắm",
                "Tớ thik ăn kem socola lắm",
                "Tớ thích ăn kem socola lém",
                "Tớ thik ăn kem sôcôla lém"
            ],
            hint: "Sửa lại 'thik' và 'lém'",
            type: "simple",
            timeLimit: 0
        },
        
        // Mức 11-20: Lỗi viết tắt & teencode
        {
            id: 11,
            content: "hk bít bn ns j lun á",
            correctAnswer: "Không biết bạn nói gì luôn á",
            options: [
                "Không biết bạn nói gì luôn á",
                "Không biết bạn nói j luôn á",
                "Hông biết bạn nói gì luôn á",
                "Không bít bạn nói gì luôn á"
            ],
            hint: "Sửa lại 'hk', 'bít', 'bn', 'ns', 'j', 'lun'",
            type: "teencode",
            timeLimit: 0
        },
        {
            id: 12,
            content: "Đừng buồn nka, tui thưn bạn nhìu lém",
            correctAnswer: "Đừng buồn nữa, tôi thương bạn nhiều lắm",
            options: [
                "Đừng buồn nữa, tôi thương bạn nhiều lắm",
                "Đừng buồn nka, tôi thương bạn nhiều lắm",
                "Đừng buồn nữa, tui thưn bạn nhiều lắm",
                "Đừng buồn nữa, tôi thương bạn nhìu lắm"
            ],
            hint: "Sửa lại 'nka', 'tui', 'thưn', 'nhìu', 'lém'",
            type: "teencode",
            timeLimit: 0
        },
        {
            id: 13,
            content: "Đag đi cf vs nhóm bạn, về trễ tí nha",
            correctAnswer: "Đang đi cà phê với nhóm bạn, về trễ tí nha",
            options: [
                "Đang đi cà phê với nhóm bạn, về trễ tí nha",
                "Đang đi cafe với nhóm bạn, về trễ tí nha",
                "Đag đi cà phê với nhóm bạn, về trễ tí nha",
                "Đang đi cf với nhóm bạn, về trễ tí nha"
            ],
            hint: "Sửa lại 'Đag', 'cf', 'vs'",
            type: "teencode",
            timeLimit: 0
        },
        {
            id: 14,
            content: "Tối nay t đi xem phim vs ny nha",
            correctAnswer: "Tối nay tôi đi xem phim với người yêu nha",
            options: [
                "Tối nay tôi đi xem phim với người yêu nha",
                "Tối nay tôi đi xem phim vs người yêu nha",
                "Tối nay t đi xem phim với người yêu nha",
                "Tối nay tôi đi xem phim với ny nha"
            ],
            hint: "Sửa lại 't', 'vs', 'ny'",
            type: "teencode",
            timeLimit: 0
        },
        {
            id: 15,
            content: "Iu cậu nhìu lém, đừng giận mk nka",
            correctAnswer: "Yêu cậu nhiều lắm, đừng giận mình nữa",
            options: [
                "Yêu cậu nhiều lắm, đừng giận mình nữa",
                "Yêu cậu nhiều lắm, đừng giận mk nữa",
                "Iu cậu nhiều lắm, đừng giận mình nữa",
                "Yêu cậu nhìu lắm, đừng giận mình nka"
            ],
            hint: "Sửa lại 'Iu', 'nhìu', 'lém', 'mk', 'nka'",
            type: "teencode",
            timeLimit: 0
        },
        
        // Mức 21-30: Lỗi pha tiếng Anh bừa bãi
        {
            id: 21,
            content: "Tui thấy cái này so funny lun á",
            correctAnswer: "Tôi thấy cái này buồn cười thật sự luôn á",
            options: [
                "Tôi thấy cái này buồn cười thật sự luôn á",
                "Tôi thấy cái này rất funny luôn á",
                "Tui thấy cái này buồn cười thật sự luôn á",
                "Tôi thấy cái này so funny luôn á"
            ],
            hint: "Sửa lại 'Tui', 'so funny', 'lun'",
            type: "english_mix",
            timeLimit: 0
        },
        {
            id: 22,
            content: "Bạn đó cute kinh khủng, tui muốn make friend với bạn ấy",
            correctAnswer: "Bạn đó dễ thương kinh khủng, tôi muốn kết bạn với bạn ấy",
            options: [
                "Bạn đó dễ thương kinh khủng, tôi muốn kết bạn với bạn ấy",
                "Bạn đó cute kinh khủng, tôi muốn kết bạn với bạn ấy",
                "Bạn đó dễ thương kinh khủng, tui muốn make friend với bạn ấy",
                "Bạn đó dễ thương kinh khủng, tôi muốn làm bạn với bạn ấy"
            ],
            hint: "Sửa lại 'cute', 'tui', 'make friend'",
            type: "english_mix",
            timeLimit: 0
        },
        {
            id: 23,
            content: "Tui đang feel very sad vì bị fail môn Toán",
            correctAnswer: "Tôi đang cảm thấy rất buồn vì bị trượt môn Toán",
            options: [
                "Tôi đang cảm thấy rất buồn vì bị trượt môn Toán",
                "Tôi đang feel very sad vì bị trượt môn Toán",
                "Tui đang cảm thấy rất buồn vì bị fail môn Toán",
                "Tôi đang buồn vì bị trượt môn Toán"
            ],
            hint: "Sửa lại 'Tui', 'feel very sad', 'fail'",
            type: "english_mix",
            timeLimit: 0
        },
        {
            id: 24,
            content: "Hôm nay tui đi shopping và mua nhiều đồ cute lắm",
            correctAnswer: "Hôm nay tôi đi mua sắm và mua nhiều đồ dễ thương lắm",
            options: [
                "Hôm nay tôi đi mua sắm và mua nhiều đồ dễ thương lắm",
                "Hôm nay tôi đi shopping và mua nhiều đồ dễ thương lắm",
                "Hôm nay tui đi mua sắm và mua nhiều đồ cute lắm",
                "Hôm nay tôi đi mua sắm và mua nhiều đồ cute lắm"
            ],
            hint: "Sửa lại 'tui', 'shopping', 'cute'",
            type: "english_mix",
            timeLimit: 0
        },
        {
            id: 25,
            content: "Tối nay tui sẽ hang out với mấy đứa best friend",
            correctAnswer: "Tối nay tôi sẽ đi chơi với mấy đứa bạn thân",
            options: [
                "Tối nay tôi sẽ đi chơi với mấy đứa bạn thân",
                "Tối nay tôi sẽ hang out với mấy đứa bạn thân",
                "Tối nay tui sẽ đi chơi với mấy đứa best friend",
                "Tối nay tui sẽ hang out với mấy đứa bạn thân"
            ],
            hint: "Sửa lại 'tui', 'hang out', 'best friend'",
            type: "english_mix",
            timeLimit: 0
        },
        
        // Mức 31-40: Tình huống dài, nhiều lỗi trong 1 đoạn
        {
            id: 31,
            content: "Hnay t đi học bị thầy gọi lên trả bài mà t đã k ôn bài trc đó nên t bị điểm kém. Tối về t bị mẹ mắng vì điểm kém đó huhu t buồn wá",
            correctAnswer: "Hôm nay tôi đi học bị thầy gọi lên trả bài mà tôi đã không ôn bài trước đó nên tôi bị điểm kém. Tối về tôi bị mẹ mắng vì điểm kém đó huhu tôi buồn quá",
            options: [],
            hint: "Sửa lại 'Hnay', 't', 'k', 'trc', 'wá'",
            type: "complex",
            timeLimit: 0
        },
        {
            id: 32,
            content: "Hqua t đi cf vs nhóm bạn thân, tụi nó toàn nói chuyện gossip ng khác, t thấy very uncomfortable. T nghĩ t sẽ k hang out vs tụi nó nữa.",
            correctAnswer: "Hôm qua tôi đi cà phê với nhóm bạn thân, tụi nó toàn nói chuyện dedìm người khác, tôi thấy rất không thoải mái. Tôi nghĩ tôi sẽ không đi chơi với tụi nó nữa.",
            options: [],
            hint: "Sửa lại 'Hqua', 't', 'cf', 'vs', 'gossip', 'ng', 'very uncomfortable', 'k', 'hang out'",
            type: "complex",
            timeLimit: 0
        },
        
        // Mức 41-50: Hard mode (thời gian giới hạn)
        {
            id: 41,
            content: "Hnay t đi học trễ vì ngủ dậy muộn, bị cô giáo phạt đứng ngoài cửa. Buồn wá đi à!",
            correctAnswer: "Hôm nay tôi đi học trễ vì ngủ dậy muộn, bị cô giáo phạt đứng ngoài cửa. Buồn quá đi à!",
            options: [],
            hint: "Sửa lại 'Hnay', 't', 'wá'",
            type: "timed",
            timeLimit: 30
        },
        
        // Mức 51+: Endless mode
        {
            id: 51,
            content: "Hnay t đi shopping vs nhóm bạn thân, tụi nó toàn mua đồ cute mà đắt vãi nồi, t thì hết tiền r nên chỉ đứng nhìn thoi. Buồn vãi 😭😭😭",
            correctAnswer: "Hôm nay tôi đi mua sắm với nhóm bạn thân, tụi nó toàn mua đồ dễ thương mà đắt quá trời, tôi thì hết tiền rồi nên chỉ đứng nhìn thôi. Buồn quá 😭😭😭",
            options: [],
            hint: "Sửa lại 'Hnay', 't', 'shopping', 'vs', 'cute', 'vãi nồi', 'r', 'thoi', 'vãi'",
            type: "endless",
            timeLimit: 30
        }
    ]
};

// Xuất dữ liệu để sử dụng trong file game.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = gameData;
}