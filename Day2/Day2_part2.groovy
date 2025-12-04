// Input example
// 11-22,95-115,998-1012,1188511880-1188511890,222220-222224,
// 1698522-1698528,446443-446449,38593856-38593862,565653-565659,
// 824824821-824824827,2121212118-2121212124
def inputFile = new File('input.txt').text

def inputs = inputFile.split(',')

def invalidTotal = 0

def findInvalidIds = { start, end ->
    (start..end).findAll { n -> n.toString() ==~ /^(.+?)\1+$/ }
}

inputs.each (input -> {
    def rangeParts = input.split('-')
    def rangeStart = rangeParts[0].toLong()
    def rangeEnd = rangeParts[1].toLong()
    def invalidIds = findInvalidIds(rangeStart, rangeEnd)
    if(invalidIds.size() > 0) {
        invalidIds.each { invalidId ->
            invalidTotal += invalidId
        }
    }
})

println(invalidTotal)